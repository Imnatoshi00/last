import Section from "./section";
import bg from "../assets/export.jpg";

export default function ExportData({ expenses }) {
  const exportData = () => {
    const blob = new Blob([JSON.stringify(expenses, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "expenses.json";
    a.click();
  };

  return (
    <Section bg={bg}>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center">
        <h2 className="text-2xl font-bold mb-4">Export Data</h2>
        <button
          onClick={exportData}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Download JSON
        </button>
      </div>
    </Section>
  );
}
