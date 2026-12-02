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
	return toTicket(result.rows[0]);
};

export const TicketRepository = {
	getAllTickets,
	createTicket,
};
