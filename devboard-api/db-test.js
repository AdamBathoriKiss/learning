//import { getAllTickets } from "./repositories/ticket.repository.js";
import { pool } from "./db.js";
import { TicketRepository } from "./repositories/ticket.repository.js";

/*console.log(await getAllTickets());
await pool.end();
*/

const t = await TicketRepository.createTicket({
    title: "x'); DELETE FROM tickets; --",
    description: "teszt", responsible: "a@b.hu",
    status: "todo", priority: "low",
});
console.log(t);
await pool.end();
