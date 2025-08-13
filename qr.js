const QRCode = require('qrcode');

async function generateTicketQR(data) {
  try {
    return await QRCode.toDataURL(data);
  } catch (err) {
    console.error('QR Generation Error:', err);
    throw err;
  }
}

module.exports = { generateTicketQR };