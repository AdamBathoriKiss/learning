import { pool } from "../db.js";

const toTicket = (row) => ({
	id: String(row.id),
	title: row.title,
	description: row.description,
	responsible: row.responsible,
	status: row.status,
	priority: row.priority,
	updatedAt: row.updated_at,
	gitHubIssueNumber: row.github_issue_number,
});

const getAllTickets = async () => {
	const result = await pool.query("SELECT * FROM tickets ORDER BY id");
	return result.rows.map(toTicket);
};

const getTicketById = async (id) => {
	const result = await pool.query("SELECT * FROM tickets WHERE id=$1 ORDER BY id",[id]);
	return toTicket(result.rows[0]);
};

const createTicket = async (ticket) => {
	const result = await pool.query(
		`INSERT INTO tickets
            (title, description, responsible, status, priority, github_issue_number)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
		[
			ticket.title,
			ticket.description,
			ticket.responsible,
			ticket.status,
			ticket.priority,
			ticket.gitHubIssueNumber ?? null,
		],
	);
	return result.rows[0] ? toTicket(result.rows[0]) : null;
};

const updateTicket = async (id, ticket) => {
	const result = await pool.query(
		`UPDATE tickets
		 SET title = $1,
		     description = $2,
		     responsible = $3,
		     status = COALESCE($4, status),
		     priority = COALESCE($5, priority),
		     github_issue_number = $6,
		     updated_at = now()
		 WHERE id = $7
		 RETURNING *`,
		[
			ticket.title,
			ticket.description,
			ticket.responsible,
			ticket.status ?? null,
			ticket.priority ?? null,
			ticket.gitHubIssueNumber ?? null,
			id,
		],
	);
	return result.rows[0] ? toTicket(result.rows[0]) : null;
};

export const TicketRepository = {
	getAllTickets,
	getTicketById,
	createTicket,
	updateTicket
};
