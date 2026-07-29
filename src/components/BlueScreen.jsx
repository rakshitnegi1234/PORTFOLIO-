export default function BlueScreen({ active }) {
  return (
    <section
      className={`fixed inset-0 z-[70] bg-[#0000AA] px-8 py-10 font-mono text-white transition-opacity duration-150 ${
        active ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!active}
    >
      <div className="mx-auto max-w-5xl text-base leading-6 [font-family:'Courier_New',Consolas,monospace]">
        <p className="mb-6">
          A problem has been detected and Windows has been shut down to prevent
          damage to your computer.
        </p>
        <p className="mb-6">ERR_INTERNET_EXPLORER_FATAL_CRASH</p>
        <p className="mb-6">
          If this is the first time you've seen this stop error screen, restart
          your computer. If this screen appears again, follow these steps:
        </p>
        <p className="mb-10">
          Check to make sure any new hardware or software is properly installed.
        </p>

        <p>
          Rebooting desktop in 4 seconds...
        </p>
      </div>
    </section>
  );
}
