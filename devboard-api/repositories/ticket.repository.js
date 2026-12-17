import { pool } from "../db.js";

const toTicket = (row) => ({
	id: String(row.id),
	title: row.title,
	description: row.description,
	responsible: row.responsible,
	responsibleId: row.responsible_id,
	responsibleName: row.responsible_name ?? null,
	status: row.status,
	priority: row.priority,
	updatedAt: row.updated_at,
	gitHubIssueNumber: row.github_issue_number,
});

const getAllTickets = async () => {
	const result = await pool.query(`
		SELECT t.*, u.name AS responsible_name
		FROM tickets AS t
		LEFT JOIN users AS u ON u.id = t.responsible_id
		ORDER BY t.id
	`);
	return result.rows.map(toTicket);
};

const getTicketById = async (id) => {
	const result = await pool.query(
		`SELECT t.*, u.name AS responsible_name
		 FROM tickets AS t
		 LEFT JOIN users AS u ON u.id = t.responsible_id
		 WHERE t.id = $1`,
		[id],
	);
	return result.rows[0] ? toTicket(result.rows[0]) : null;
};

const createTicket = async (ticket) => {
	const result = await pool.query(
		`INSERT INTO tickets
    	(title, description, responsible, responsible_id, status, priority, github_issue_number)
		VALUES ($1, $2, $3, (SELECT id FROM users WHERE email = $3), $4, $5, $6)
		RETURNING id`,
		[
			ticket.title,
			ticket.description,
			ticket.responsible,
			ticket.status,
			ticket.priority,
			ticket.gitHubIssueNumber ?? null,
		],
	);
	return getTicketById(result.rows[0].id);
};

const updateTicket = async (id, ticket) => {
	const result = await pool.query(
		`UPDATE tickets
		 SET title = $1,
		     description = $2,
		     responsible = $3,
			 responsible_id = (SELECT id FROM users WHERE email = $3),
		     status = COALESCE($4, status),
		     priority = COALESCE($5, priority),
		     github_issue_number = $6,
		     updated_at = now()
		 WHERE id = $7
		 RETURNING id`,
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
	return result.rows[0] ? getTicketById(result.rows[0].id) : null;
};

const deleteTicket = async (id) => {
	const result = await pool.query(`DELETE FROM tickets WHERE id=$1 RETURNING *`, [id]);
	return result.rows[0] ? toTicket(result.rows[0]) : null;
};

export const TicketRepository = {
	getAllTickets,
	getTicketById,
	createTicket,
	updateTicket,
	deleteTicket,
};
