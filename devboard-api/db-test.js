import { getAllTickets } from "./repositories/ticket.repository.js";
import { pool } from "./db.js";

console.log(await getAllTickets());
await pool.end();