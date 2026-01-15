import { useState } from "react";
import Section from "./section";
import bg from "../assets/budget.jpg";

export default function Budget({
  expenses,
  setExpenses,
  weeklyBudget,
  setWeeklyBudget,
}) {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  const addExpense = (e) => {
    e.preventDefault();
    if (!desc || !amount || !date) return;

    setExpenses([...expenses, { desc, amount: Number(amount), date }]);
    setDesc("");
    setAmount("");
    setDate("");
  };

  return (
    <Section bg={bg}>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2">Weekly Budget</h2>
          <input
            className="w-full p-2 border rounded"
            type="number"
            placeholder="Enter weekly budget"
            value={weeklyBudget}
            onChange={(e) => setWeeklyBudget(e.target.value)}
          />
          {weeklyBudget && total > weeklyBudget && (
            <p className="text-red-600 mt-2">⚠ Budget exceeded</p>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-2">Add Expense</h2>
          <form onSubmit={addExpense} className="space-y-2">
            <input
              className="w-full p-2 border rounded"
              placeholder="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <input
              className="w-full p-2 border rounded"
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <input
              className="w-full p-2 border rounded"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <button className="bg-black text-white px-4 py-2 rounded">
              Add
            </button>
          </form>
        </div>
      </div>
    </Section>
  );
}
