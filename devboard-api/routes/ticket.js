import express from "express";
import { TicketService } from "../services/ticket.service.js";
const router = express.Router();

router.get("/", async (req, res) => {
	try {
		const ticketList = await TicketService.getTicketList();
		return res.json(ticketList);
	} catch (error) {
		return res.status(500).json({ message: "Szerverhiba történt" });
	}
});

router.get("/:id", async (req, res) => {
	const id = req.params.id;
	try {
		const ticketList = await TicketService.getTicketbyId(id);
		return res.json(ticketList);
	} catch (error) {
		return res.status(500).json({ message: "Szerverhiba történt" });
	}
});

router.post("/", async (req, res) => {
	try {
		const newTicket = await TicketService.createTicket(req.body);
		return res.status(201).json(newTicket);
	} catch (error) {
		console.log(error);
		res.status(400).json({ message: error.message });
	}
});

router.patch("/:id", async(req, res) => {
	const id = req.params.id;
	try {
		const modifiedTicket = await TicketService.editTicket(id,req.body);
		res.json(modifiedTicket);
	} catch (error) {
		console.log(error);
		res.status(404).json({ message: error.message });
	}
});

export default router;
