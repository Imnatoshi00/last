import { useState } from "react";
import Navbar from "./components/navbar";
import Home from "./components/home";
import Budget from "./components/budget";
import History from "./components/history";
import Analytics from "./components/analytics";
import ExportData from "./components/exportData";

export default function App() {
  const [section, setSection] = useState("home");
  const [expenses, setExpenses] = useState([]);
  const [weeklyBudget, setWeeklyBudget] = useState("");

  return (
    <>
      <Navbar setSection={setSection} />

      {section === "home" && <Home />}
      {section === "budget" && (
        <Budget
          expenses={expenses}
          setExpenses={setExpenses}
          weeklyBudget={weeklyBudget}
          setWeeklyBudget={setWeeklyBudget}
        />
      )}
      {section === "history" && <History expenses={expenses} />}
      {section === "analytics" && (
        <Analytics expenses={expenses} weeklyBudget={weeklyBudget} />
      )}
      {section === "export" && <ExportData expenses={expenses} />}
    </>
  );
}
