import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StartMenu from './StartMenu.jsx';

function formatTime(date) {
  return new Intl.DateTimeFormat([], {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function VolumeIcon({ muted }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="M4 9v6h4l5 4V5L8 9H4Z"
        fill="currentColor"
        stroke="currentColor"
        strokeLinejoin="round"
      />
      {muted ? (
        <>
          <path d="m17 9 4 6M21 9l-4 6" stroke="currentColor" strokeWidth="2" />
        </>
      ) : (
        <>
          <path d="M16 8c1 1 1.5 2.4 1.5 4S17 15 16 16" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M18.5 6c1.7 1.6 2.5 3.5 2.5 6s-.8 4.4-2.5 6" fill="none" stroke="currentColor" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

function FullscreenIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function WindowsLogo() {
  return (
    <span className="grid h-5 w-5 grid-cols-2 gap-[1px] drop-shadow-[1px_1px_0_rgba(0,0,0,0.35)]" aria-hidden="true">
      <span className="bg-[#f04a24]" />
      <span className="bg-[#50b948]" />
      <span className="bg-[#2274d9]" />
      <span className="bg-[#f6c431]" />
    </span>
  );
}

export default function Taskbar({
  soundMuted,
  openWindows,
  activeWindowId,
  onOpenWindow,
  onRestoreWindow,
  onFocusWindow,
  onToggleSound,
  retroMode,
  onToggleRetroMode,
  onShutdown,
}) {
  const [startOpen, setStartOpen] = useState(false);
  const [time, setTime] = useState(() => formatTime(new Date()));
  const menuRef = useRef(null);
  const startButtonRef = useRef(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTime(formatTime(new Date()));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!startOpen) return;

    function closeOnOutsideClick(event) {
      const target = event.target;
      if (
        menuRef.current?.contains(target) ||
        startButtonRef.current?.contains(target)
      ) {
        return;
      }

      setStartOpen(false);
    }

    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [startOpen]);

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      return;
    }

    document.exitFullscreen?.();
  }

  function handleShutdown() {
    setStartOpen(false);
    onShutdown();
  }

  function handleWindowTabClick(windowItem) {
    if (windowItem.minimized) {
      onRestoreWindow(windowItem.id);
      return;
    }

    onFocusWindow(windowItem.id);
  }

  return (
    <>
      <AnimatePresence>
        {startOpen && (
          <StartMenu
            menuRef={menuRef}
            onClose={() => setStartOpen(false)}
            onOpenWindow={onOpenWindow}
            onShutdown={handleShutdown}
          />
        )}
      </AnimatePresence>

      <footer className="fixed inset-x-0 bottom-0 z-30 flex h-10 items-center border-b border-[#061b5b] border-t border-[#78a9ff] bg-gradient-to-b from-[#245edb] to-[#0f308b] font-xp shadow-[0_-1px_4px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.35)]">
        <button
          ref={startButtonRef}
          type="button"
          onClick={() => setStartOpen((open) => !open)}
          className={`flex h-[38px] min-w-32 cursor-pointer items-center gap-2 rounded-r-2xl border-b border-[#0d5c13] border-r border-[#0d5c13] border-t border-[#b2f09a] bg-gradient-to-b from-[#7bea66] via-[#2fa52f] to-[#126d16] px-4 text-left text-lg font-bold italic text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-2px_0_rgba(0,0,0,0.25),2px_0_6px_rgba(0,0,0,0.4)] transition hover:brightness-110 active:translate-y-px active:brightness-95 ${
            startOpen ? 'brightness-90' : ''
          }`}
          aria-expanded={startOpen}
          aria-controls="start-menu"
        >
          <WindowsLogo />
          <span className="drop-shadow-[1px_2px_1px_rgba(0,0,0,0.65)]">
            start
          </span>
        </button>

        <div className="ml-2 flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
          {openWindows.map((windowItem) => {
            const selected =
              windowItem.id === activeWindowId && !windowItem.minimized;

            return (
              <motion.button
                key={windowItem.id}
                type="button"
                onClick={() => handleWindowTabClick(windowItem)}
                whileHover={{
                  scale: 1.02,
                  transition: { repeat: Infinity, repeatType: 'reverse', duration: 0.55 },
                }}
                className={`h-7 min-w-28 max-w-48 cursor-pointer truncate rounded-sm border px-3 text-left text-xs font-semibold text-white shadow-inner transition-colors duration-150 ${
                  selected
                    ? 'border-[#0a2a78] bg-[#1845a8]'
                    : 'border-[#2f73df] bg-[#2f64d6]/80 hover:bg-[#3b75dd]'
                }`}
                title={windowItem.title}
              >
                {windowItem.title}
              </motion.button>
            );
          })}
        </div>

        <div className="ml-auto flex h-full items-center gap-2 border-l border-[#0d3b9d] bg-gradient-to-b from-[#18a8f1] to-[#0874c9] px-3 text-sm text-white shadow-inner">
          <button
            type="button"
            onClick={onToggleSound}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded border border-white/20 bg-white/10 transition hover:bg-white/20"
            aria-label={soundMuted ? 'Unmute site sounds' : 'Mute site sounds'}
          >
            <VolumeIcon muted={soundMuted} />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="grid h-7 w-7 cursor-pointer place-items-center rounded border border-white/20 bg-white/10 transition hover:bg-white/20"
            aria-label="Toggle fullscreen"
          >
            <FullscreenIcon />
          </button>

          <button
            type="button"
            onClick={onToggleRetroMode}
            className={`grid h-7 min-w-9 cursor-pointer place-items-center rounded border px-2 text-[10px] font-bold transition ${
              retroMode
                ? 'border-[#efffbc] bg-[#d8ff7a]/25 text-[#f6ffcb]'
                : 'border-white/20 bg-white/10 hover:bg-white/20'
            }`}
            aria-pressed={retroMode}
            aria-label="Toggle CRT retro mode"
            title="CRT mode"
          >
            CRT
          </button>

          <time className="min-w-16 text-center text-xs font-semibold" dateTime={new Date().toISOString()}>
            {time}
          </time>
        </div>
      </footer>
    </>
  );
}
