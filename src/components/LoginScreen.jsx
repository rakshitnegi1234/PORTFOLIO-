export default function LoginScreen({ active, onLogin }) {
  return (
    <section
      className={`fixed inset-0 z-[55] flex flex-col bg-[#5a7edc] font-xp text-white transition-opacity duration-500 ${
        active ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!active}
    >
      <div className="h-20 bg-gradient-to-r from-[#1746a6] via-[#245edb] to-[#1746a6]" />

      <div className="flex min-h-0 flex-1 items-center justify-center bg-gradient-to-b from-[#7697e8] via-[#5f84df] to-[#4f75d4] px-6">
        <div className="grid w-full max-w-3xl grid-cols-1 gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div className="text-center md:text-right">
            <h1 className="text-4xl font-semibold tracking-normal">
              Windows XP
            </h1>
            <p className="mt-2 text-sm text-[#e5ecff]">
              To begin, click your user name
            </p>
          </div>

          <button
            type="button"
            onClick={onLogin}
            className="flex max-w-sm items-center gap-4 rounded-md border border-white/40 bg-white/10 p-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_12px_rgba(0,0,0,0.25)] hover:bg-white/20 focus:bg-white/25 focus:outline-none"
          >
            <span className="grid h-16 w-16 place-items-center rounded-md border-2 border-white bg-gradient-to-b from-[#fce8a3] to-[#d99025] text-2xl font-bold text-[#6b3d00]">
              R
            </span>
            <span>
              <span className="block text-xl font-semibold">Rakshit</span>
              <span className="mt-1 block text-sm text-[#edf3ff]">
                Login to portfolio desktop
              </span>
            </span>
          </button>
        </div>
      </div>

      <div className="h-20 bg-gradient-to-r from-[#1746a6] via-[#245edb] to-[#1746a6]" />
    </section>
  );
}
