export default function ShutdownScreen({ active }) {
  return (
    <section
      className={`fixed inset-0 z-50 grid place-items-center bg-black transition-opacity duration-700 ${
        active ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!active}
    >
      <div className="w-full max-w-xl border-y border-[#1f4cb3] bg-gradient-to-b from-[#4f7de3] via-[#245edb] to-[#0f308b] px-8 py-10 text-center font-xp shadow-[0_0_40px_rgba(0,0,0,0.7)]">
        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded bg-white/90 text-3xl font-bold text-[#245edb]">
          XP
        </div>
        <h2 className="text-2xl font-semibold text-white">Logging off...</h2>
        <p className="mt-3 text-sm text-[#dbe7ff]">Windows is shutting down</p>
        <div className="mx-auto mt-8 h-2 w-56 overflow-hidden rounded bg-[#0b246c]">
          <div className="shutdown-progress h-full w-1/2 rounded bg-[#9fc7ff]" />
        </div>
      </div>
    </section>
  );
}
