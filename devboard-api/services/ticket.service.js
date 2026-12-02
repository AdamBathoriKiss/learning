import { TicketRepository } from "../repositories/ticket.repository.js";
import { ticketList } from "../ticketList.js";

const allowedKeys = ["title", "description", "responsible", "status", "priority", "gitHubIssueNumber"];
const statuses = ["todo", "in_progress", "closed"];
const priorities = ["low", "medium", "high"];

const validateTicket = (field, value) => {
	if (field === "status" && !statuses.find((item) => item === value)) {
		throw Error("Nem megfelelő státusz");
	}
	if (field === "priority" && !priorities.find((item) => item === value)) {
		throw Error("Nem megfelelő prioritás");
	}
};

const emptyStringChecker = (fieldList) => {
	if (Array.isArray(fieldList)) {
		fieldList.forEach((field) => {
			const checkedField = typeof field.value === "string" && field.value.trim(" ").length > 0;

			if (!checkedField) {
				throw Error(`Hiányzó ${field.name}`);
			}
		});
	}
};

const getTicketList = () => {
	let ticketList = TicketRepository.getAllTickets().then((res) => {
		return res;
	});
	return ticketList;
};

const getTicketbyId = (id) => {
	if(id === undefined || id=== null || id === ""){
		throw Error('Ezzel az id-val nem található ticket')
	}
	let ticketById = TicketRepository.getTicketById(id).then((res) => {
		return res;
	});
	return ticketById;
};

const createTicket = (body) => {
	let newTicket = {};

	emptyStringChecker([
		{ name: "title", value: body.title },
		{ name: "description", value: body.description },
		{ name: "responsible", value: body.responsible },
	]);

	for (const [key, value] of Object.entries(body)) {
		const allowedKey = allowedKeys.find((item) => item === key);
		validateTicket(allowedKey, value);
		if (allowedKey !== undefined && value !== undefined && value !== "") {
			newTicket[key] = value;
		}
	}

	return TicketRepository.createTicket(newTicket);
};

const editTicket = async (id, body) => {
	const index = await TicketRepository.getTicketById(id).then((res) => {
		return res;
	}); //ticketList.findIndex((item) => item.id === id);
	let modifiedTicket = {};
	if (!Object.hasOwn(index, "id")) {
		throw Error("A megadott id-val nem található ticket");
	}

	emptyStringChecker([
		{ name: "title", value: body.title },
		{ name: "description", value: body.description },
		{ name: "responsible", value: body.responsible },
	]);

	for (const [key, value] of Object.entries(body)) {
		const allowedKey = allowedKeys.find((item) => item === key);
		validateTicket(allowedKey, value);
		if (allowedKey !== undefined && value !== undefined && value !== "") {
			modifiedTicket[key] = value;
		}
	}

	return TicketRepository.updateTicket(id, modifiedTicket);
};

export const TicketService = {
	getTicketList,
	getTicketbyId,
	createTicket,
	editTicket,
};
