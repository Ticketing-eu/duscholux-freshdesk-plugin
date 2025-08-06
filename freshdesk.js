import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.FRESHDESK_API_KEY;
const domain = process.env.FRESHDESK_DOMAIN;

export async function getAllTickets() {
  try {
    const response = await axios.get(`https://${domain}.freshdesk.com/api/v2/tickets`, {
      auth: {
        username: apiKey,
        password: ''
      }
    });
    return response.data;
  } catch (error) {
    console.error('Fehler beim Abrufen der Tickets:', error.response?.data || error.message);
    return [];
  }
}
