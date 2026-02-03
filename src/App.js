import React, { useState } from "react";
import "./App.css";

function App() {
  const [active, setActive] = useState("");
  const [balance, setBalance] = useState(null);
  const [loan, setLoan] = useState(null);
  const [transactions, setTransactions] = useState([]);

  const fetchBalance = () => {
    setActive("balance");
    fetch("http://localhost:8080/balance")
      .then(res => res.json())
      .then(data => setBalance(data));
  };

  const fetchLoan = () => {
    setActive("loan");
    fetch("http://localhost:8080/loan")
      .then(res => res.json())
      .then(data => setLoan(data));
  };

  const fetchTransactions = () => {
    setActive("transactions");
    fetch("http://localhost:8080/transactions")
      .then(res => res.json())
      .then(data => setTransactions(data));
  };

  return (
    <div className="App">
      <h1>Core Banking Dashboard</h1>

      <button onClick={fetchBalance}>View Balance</button>
      <button onClick={fetchLoan} style={{ marginLeft: "10px" }}>
        View Loan
      </button>
      <button onClick={fetchTransactions} style={{ marginLeft: "10px" }}>
        View Transactions
      </button>

      {active === "balance" && balance && (
        <div>
          <h2>Balance Details</h2>
          <p>Account ID: {balance.accountId}</p>
          <p>Balance: {balance.balance}</p>
          <p>Status: {balance.status}</p>
        </div>
      )}

      {active === "loan" && loan && (
        <div>
          <h2>Loan Details</h2>
          <p>Loan ID: {loan.loanId}</p>
          <p>Amount: {loan.amount}</p>
          <p>Status: {loan.status}</p>
        </div>
      )}

      {active === "transactions" && transactions.length > 0 && (
        <div>
          <h2>Transaction History</h2>
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Type</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn, index) => (
                <tr key={index}>
                  <td>{txn.txnId}</td>
                  <td>{txn.type}</td>
                  <td>{txn.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
