import { useEffect, useState } from "react";

const API_URL = "http://fintech-backend-svc:3000/api";

export default function App() {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/accounts`)
      .then((r) => r.json())
      .then((d) => setAccounts(d));
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Fintech Panel</h1>
      <p>Datos del backend:</p>

      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Saldo</th>
            <th>Moneda</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((acc) => (
            <tr key={acc.id}>
              <td>{acc.id}</td>
              <td>{acc.name}</td>
              <td>{acc.balance}</td>
              <td>{acc.currency}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
