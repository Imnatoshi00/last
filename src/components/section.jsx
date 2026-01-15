export default function Section({ bg, children }) {
  return (
    <section
      className="min-h-screen bg-cover bg-center flex items-center justify-center section-animate"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* centered content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4">
        {children}
      </div>
    </section>
  );
}
