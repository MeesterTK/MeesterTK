const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');
const { generateTicketQR } = require('./qr');
const { sendTicket } = require('./email');
const { lipaNaMpesa } = require('./mpesa');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('frontend'));

app.post('/pay', async (req, res) => {
  const { name, email, phone, tickets } = req.body;
  try {
    const amount = tickets * 500;
    const mpesaResponse = await lipaNaMpesa(phone, amount);
    db.run(`INSERT INTO purchases (name, email, phone, tickets) VALUES (?, ?, ?, ?)`, [name, email, phone, tickets]);
    res.json({ success: true, message: 'Payment request sent', mpesa: mpesaResponse });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Payment initiation failed' });
  }
});

app.post('/simulate', async (req, res) => {
  const { name, email, phone, tickets } = req.body;
  try {
    const qr = await generateTicketQR(`${name}|${email}|${tickets}|Ultra Day Rave`);
    await sendTicket(email, 'Ultra Day Rave', qr);
    db.run(`INSERT INTO purchases (name, email, phone, tickets, qr_code, paid) VALUES (?, ?, ?, ?, ?, 1)`,
      [name, email, phone, tickets, qr]);
    res.json({ success: true, message: 'Simulated payment and ticket sent' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Simulation failed' });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});