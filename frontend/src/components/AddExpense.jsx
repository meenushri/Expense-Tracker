import { useState } from "react";

function AddExpense({ addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return alert("Please fill all fields!");

    addExpense({ title, amount: Number(amount), category });

    // Clear form
    setTitle("");
    setAmount("");
  };

  return (
    <div className="add-expense">
      <h3>➕ Add Expense</h3>
      <input
        type="text"
        placeholder="Expense name (e.g. Pizza)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount (e.g. 200)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Other</option>
      </select>
      <button onClick={handleSubmit}>Add Expense</button>
    </div>
  );
}

export default AddExpense;