import Section from "./section";
import bg from "../assets/history.jpg";

export default function History({ expenses }) {
  return (
    <Section bg={bg}>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl">
        <h2 className="text-2xl font-bold mb-4">History</h2>
        <ul className="space-y-2">
          {expenses.map((e, i) => (
            <li key={i}>
              {e.desc} – ₹{e.amount} ({e.date})
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
