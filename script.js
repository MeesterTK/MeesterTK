document.getElementById('ticketForm').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    tickets: parseInt(form.tickets.value)
  };
  const res = await fetch('/pay', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const result = await res.json();
  document.getElementById('status').textContent = result.message;
});

document.getElementById('simulateBtn').addEventListener('click', async () => {
  const form = document.getElementById('ticketForm');
  const data = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    tickets: parseInt(form.tickets.value)
  };
  const res = await fetch('/simulate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  const result = await res.json();
  document.getElementById('status').textContent = result.message;
});