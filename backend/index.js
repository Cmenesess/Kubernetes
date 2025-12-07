import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'fintech-backend' });
});

app.get('/api/accounts', (req, res) => {
  const accounts = [
    { id: 1, name: 'Cuenta corriente', balance: 1250.5, currency: 'USD' },
    { id: 2, name: 'Cuenta de ahorro', balance: 3200.0, currency: 'USD' },
    { id: 3, name: 'Inversión a plazo fijo', balance: 10000.0, currency: 'USD' }
  ];
  res.json(accounts);
});

app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
