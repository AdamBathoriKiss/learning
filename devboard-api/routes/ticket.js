import express from "express";
import { TicketService } from "../services/ticket.service.js";
const router = express.Router();

router.get("/", async (req, res) => {
	try {
		const ticketList = await TicketService.getTicketList();
		return res.json(ticketList);
	} catch (error) {
		console.error(error);
		return res.status(500).json({ message: "Szerverhiba történt" });
	}
});

router.post("/", async (req, res) => {
	try {
		const newTicket = await TicketService.createTicket(req.body);
		return res.status(201).json(newTicket);
	} catch (error) {
		console.error(error);
		res.status(400).json({ message: error.message });
	}
});

router.patch("/:id", async(req, res) => {
	const id = req.params.id;
	try {
		const modifiedTicket = await TicketService.editTicket(id,req.body);
		res.json(modifiedTicket);
	} catch (error) {
		console.error(error);
		res.status(404).json({ message: error.message });
	}
});

router.delete("/:id", async(req, res) => {
	const id = req.params.id;
	try {
		const modifiedTicket = await TicketService.deleteTicket(id);
		res.json(modifiedTicket);
	} catch (error) {
		console.error(error);
		res.status(404).json({ message: error.message });
	}
});

export default router;
