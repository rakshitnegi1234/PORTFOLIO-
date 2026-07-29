import { motion } from 'framer-motion';

const pinnedPrograms = [
  { label: 'About Me', appId: 'about' },
  { label: 'Resume.pdf', appId: 'resume' },
  { label: 'AI Projects', appId: 'projects' },
  { label: 'Skills', appId: 'skills' },
  { label: 'Contact', appId: 'contact' },
];

const systemLinks = [
  { label: 'My Documents', detail: 'Updated Resume', appId: 'resume' },
  { label: 'My Computer', detail: 'Portfolio & Github', appId: 'github' },
];

export default function StartMenu({ menuRef, onClose, onOpenWindow, onShutdown }) {
  function openMenuWindow(appId) {
    onOpenWindow(appId);
    onClose();
  }

  return (
    <motion.nav
      id="start-menu"
      ref={menuRef}
      className="fixed bottom-10 left-0 z-40 w-[min(420px,calc(100vw-16px))] overflow-hidden rounded-t-lg border border-[#0f308b] bg-white font-xp shadow-[4px_-4px_14px_rgba(0,0,0,0.35)]"
      aria-label="Start menu"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 20, opacity: 0 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
    >
      <header className="bg-gradient-to-r from-[#245edb] to-[#0f308b] px-4 py-3 text-xl font-semibold text-white shadow-inner">
        Rakshit Negi
      </header>

      <div className="grid grid-cols-[1.15fr_0.85fr]">
        <section className="bg-white p-2 text-[#111]">
          <p className="mb-2 px-2 text-xs font-bold uppercase text-[#777]">
            Pinned Programs
          </p>
          {pinnedPrograms.map((program) => (
            <button
              key={program.label}
              type="button"
              onClick={() => openMenuWindow(program.appId)}
              className="flex w-full items-center gap-3 rounded px-2 py-2 text-left text-sm font-semibold hover:bg-[#316ac5] hover:text-white"
            >
              <span className="grid h-8 w-8 place-items-center rounded bg-gradient-to-b from-[#f8f8f8] to-[#d7d7d7] text-[#245edb] shadow-inner">
                {program.label.slice(0, 1)}
              </span>
              {program.label}
            </button>
          ))}
        </section>

        <section className="border-l border-[#8ba5dc] bg-[#d6e5fb] p-2 text-[#12356f]">
          {systemLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => openMenuWindow(link.appId)}
              className="block w-full rounded px-3 py-2 text-left text-sm font-semibold hover:bg-[#316ac5] hover:text-white"
            >
              {link.label}
              <span className="block text-xs font-normal opacity-80">
                {link.detail}
              </span>
            </button>
          ))}

          <div className="my-2 h-px bg-[#9cb7e7]" />

          <button
            type="button"
            onClick={onShutdown}
            className="w-full rounded px-3 py-2 text-left text-sm font-semibold hover:bg-[#316ac5] hover:text-white"
          >
            Log Off
            <span className="block text-xs font-normal opacity-80">
              Shut down portfolio
            </span>
          </button>
        </section>
      </div>
    </motion.nav>
  );
}
