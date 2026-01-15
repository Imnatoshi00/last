import Section from "./section";
import bg from "../assets/home.jpg";

export default function Home() {
  return (
    <Section bg={bg}>
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-8 shadow-xl text-center">
        <h1 className="text-3xl font-bold mb-4">Expense Tracker</h1>
        <p>Managing money becomes easier when you track it properly.</p>
        <p>Record daily expenses with date and amount.</p>
        <p>Set a weekly budget to control overspending.</p>
        <p>All transactions are stored safely.</p>
        <p>Analytics give clear spending insights.</p>
        <p>Simple design, practical use.</p>
      </div>
    </Section>
  );
}
