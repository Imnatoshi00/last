// export default function Navbar({ setSection }) {
//   return (
//     <nav className="navbar">
//       <button onClick={() => setSection("home")}>Home</button>
//       <button onClick={() => setSection("budget")}>Budget</button>
//       <button onClick={() => setSection("history")}>History</button>
//       <button onClick={() => setSection("analytics")}>Analytics</button>
//       <button onClick={() => setSection("export")}>Export</button>
//     </nav>
//   );
// }
export default function Navbar({ setSection }) {
  return (
    <nav className="fixed top-0 w-full bg-black/70 text-white flex justify-center gap-6 py-4 z-50">
      <button onClick={() => setSection("home")}>Home</button>
      <button onClick={() => setSection("budget")}>Budget</button>
      <button onClick={() => setSection("history")}>History</button>
      <button onClick={() => setSection("analytics")}>Analytics</button>
      <button onClick={() => setSection("export")}>Export</button>
    </nav>
  );
}
