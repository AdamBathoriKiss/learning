import { pool } from "../db.js";

const toTicket = (row) => ({
  id: row.id,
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

export const TicketRepository = {
  getAllTickets
}