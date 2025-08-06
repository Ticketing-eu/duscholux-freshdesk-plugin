import { getAllTickets } from './freshdesk.js';
import dotenv from 'dotenv';
dotenv.config();

(async () => {
  const tickets = await getAllTickets();
  console.log('Tickets:', tickets);
})();
