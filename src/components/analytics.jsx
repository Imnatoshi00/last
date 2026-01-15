import Section from "./section";
import bg from "../assets/analytics.jpg";

export default function Analytics({ expenses }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <Section bg={bg}>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl">
        <h2 className="text-2xl font-bold mb-4">Analytics</h2>
        <p>Total Spent: ₹{total}</p>
        <p>Items Purchased: {expenses.length}</p>
      </div>
    </Section>
  );
}
