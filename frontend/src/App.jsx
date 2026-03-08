import { useState, useEffect } from "react";
import axios from "axios";
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";
import PieChart from "./components/PieChart";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [activeTab, setActiveTab] = useState("list");

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addExpense = async (expense) => {
    await axios.post("http://localhost:5000/api/expenses", expense);
    fetchExpenses();
  };

  const deleteExpense = async (id) => {
    await axios.delete(`http://localhost:5000/api/expenses/${id}`);
    fetchExpenses();
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="app">

      <Navbar />

      <div className="header">
        <div className="total-card">
          <p>Total Spent This Month</p>
          <h2>₹{total.toLocaleString()}</h2>
          <div className="budget-bar">
            <div
              className="budget-fill"
              style={{ width: `${Math.min((total / 5000) * 100, 100)}%` }}
            />
          </div>
          <small>Budget: ₹5000</small>
        </div>
      </div>

      <div className="tabs">
        <button
          className={activeTab === "list" ? "active" : ""}
          onClick={() => setActiveTab("list")}
        >📋 List</button>
        <button
          className={activeTab === "add" ? "active" : ""}
          onClick={() => setActiveTab("add")}
        >➕ Add</button>
        <button
          className={activeTab === "chart" ? "active" : ""}
          onClick={() => setActiveTab("chart")}
        >📊 Chart</button>
      </div>

      {activeTab === "list" && (
        <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
      )}
      {activeTab === "add" && (
        <AddExpense addExpense={addExpense} setActiveTab={setActiveTab} />
      )}
      {activeTab === "chart" && (
        <PieChart expenses={expenses} />
      )}

    </div>
  );
}

export default App;