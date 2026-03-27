import { useEffect, useState } from "react";
import "./App.css";
type Transaction = {
  id: number;
  amount: number;
  type: "income" | "expense";
  title: string;
};
function App() {
  const [isReceiving, setReceiving] = useState(false);
  const [modalAdd, setModalAdd] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });
  const [amount, setAmount] = useState(0);
  const [title, setTitle] = useState("");
  const balance = transactions.reduce<number>((acc, t) => {
    return t.type === "income" ? acc + t.amount : acc - t.amount;
  }, 0);
  const addTransaction = () => {
    const newTransaction: Transaction = {
      id: Date.now(),
      amount,
      type: isReceiving ? "income" : "expense",
      title,
    };
    if (!amount || !title) return;
    setTransactions((prev) => [...prev, newTransaction]);

    setAmount(0);
    setTitle("");
    setModalAdd(false);
  };
  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };
  const deleteSelected = () => {
    setTransactions((prev) => prev.filter((t) => !selected.includes(t.id)));
    setSelected([]);
  };
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <div className="app">
      <div className="left">
        <h1>Expense Tracker</h1>
        <h3 id="warning">
          !WE DO NOT COLLECT YOUR PERSONAL DATA AND TRANSACTIONS!
        </h3>
      </div>
      <div className="right">
        <h2 style={{ color: balance >= 0 ? "#4caf50" : "#ff5c5c" }}>
          Your Balance: {balance}$
        </h2>
        <div className="buttons">
          <button className="add" onClick={() => setModalAdd(true)}>
            Add Transaction
          </button>
          <button className="delete" onClick={deleteSelected}>
            Delete Transaction
          </button>
        </div>
        <div className="filter"></div>
        {transactions.length === 0 && (
          <p>No transactions yet. Add your first one 💸</p>
        )}
        <div className="transactions">
          {transactions.map((t) => (
            <div key={t.id} className="transaction">
              <span id="title">{t.title} </span>
              <span className={t.type === "income" ? "income" : "expense"}>
                {t.type === "income" ? "+" : "-"}
                {t.amount}$
              </span>
              <input
                type="checkbox"
                name="deleteMark"
                id="deleteMark"
                checked={selected.includes(t.id)}
                onChange={() => toggleSelect(t.id)}
              />
            </div>
          ))}
        </div>
      </div>
      {modalAdd && (
        <div className="overlay" onClick={() => setModalAdd(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Transaction</h2>

            <div className="modal-row">
              <h4>Amount</h4>
              <button onClick={() => setReceiving((e) => !e)}>
                {isReceiving ? "+" : "-"}
              </button>

              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
              />
              <p>$</p>
            </div>

            <div className="modal-row">
              <h4>Title</h4>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <button onClick={addTransaction}>Add Transaction</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
