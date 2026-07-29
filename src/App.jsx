import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import BootScreen from './components/BootScreen.jsx';
import BlueScreen from './components/BlueScreen.jsx';
import Desktop from './components/Desktop.jsx';
import LoginScreen from './components/LoginScreen.jsx';
import RetroOverlay from './components/RetroOverlay.jsx';
import ShutdownScreen from './components/ShutdownScreen.jsx';
import Taskbar from './components/Taskbar.jsx';
import WindowContent from './components/WindowContent.jsx';
import XPWindow from './components/XPWindow.jsx';

const BOOT_DURATION_MS = 3000;
const BSOD_DURATION_MS = 4000;
const LOGOFF_DURATION_MS = 2600;

const windowDefinitions = {
  about: {
    title: 'about-me.txt - Notepad',
    bounds: { x: 160, y: 80, width: 560, height: 380 },
  },
  projects: {
    title: 'AI Projects',
    bounds: { x: 150, y: 70, width: 820, height: 520 },
  },
  'hybrid-graph': {
    title: 'Hybrid Graph Project',
    bounds: { x: 170, y: 60, width: 780, height: 500 },
  },
  forgepilot: {
    title: 'ForgePilot AI',
    bounds: { x: 190, y: 80, width: 760, height: 480 },
  },
  reviewforge: {
    title: 'ReviewForge',
    bounds: { x: 210, y: 95, width: 760, height: 480 },
  },
  agentforge: {
    title: 'AgentForge',
    bounds: { x: 230, y: 110, width: 760, height: 480 },
  },
  skills: {
    title: 'Skills',
    bounds: { x: 210, y: 90, width: 720, height: 470 },
  },
  contact: {
    title: 'Contact',
    bounds: { x: 250, y: 110, width: 620, height: 420 },
  },
  resume: {
    title: 'Resume.pdf',
    bounds: { x: 180, y: 60, width: 720, height: 520 },
  },
  github: {
    title: 'My Computer - Github',
    bounds: { x: 190, y: 90, width: 560, height: 360 },
  },
  computer: {
    title: 'My Computer',
    bounds: { x: 140, y: 70, width: 680, height: 430 },
  },
  browser: {
    title: 'Internet Explorer',
    bounds: { x: 190, y: 80, width: 780, height: 520 },
  },
  games: {
    title: 'Games',
    bounds: { x: 220, y: 90, width: 520, height: 360 },
  },
  minesweeper: {
    title: 'Minesweeper',
    bounds: { x: 260, y: 90, width: 360, height: 470 },
  },
  mario: {
    title: 'Mario.exe',
    bounds: { x: 240, y: 100, width: 640, height: 430 },
  },
  chess: {
    title: 'Chess',
    bounds: { x: 260, y: 80, width: 500, height: 560 },
  },
  recycle: {
    title: 'Recycle Bin',
    bounds: { x: 260, y: 130, width: 540, height: 340 },
  },
};

export default function App() {
  const [booted, setBooted] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [shuttingDown, setShuttingDown] = useState(false);
  const [loggedOff, setLoggedOff] = useState(false);
  const [blueScreenActive, setBlueScreenActive] = useState(false);
  const [retroMode, setRetroMode] = useState(false);
  const [windows, setWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const nextZIndexRef = useRef(1);

  useEffect(() => {
    if (booted || loggedOff || shuttingDown) return undefined;

    const timer = window.setTimeout(() => setBooted(true), BOOT_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [booted, loggedOff, shuttingDown]);

  useEffect(() => {
    if (!blueScreenActive) return undefined;

    const timer = window.setTimeout(() => {
      setBlueScreenActive(false);
      rebootDesktop();
    }, BSOD_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [blueScreenActive]);

  function getNextZIndex() {
    nextZIndexRef.current += 1;
    return nextZIndexRef.current;
  }

  function openWindow(appId) {
    const definition = windowDefinitions[appId];
    if (!definition) return;

    const nextZIndex = getNextZIndex();
    setActiveWindowId(appId);
    setWindows((currentWindows) => {
      const existingWindow = currentWindows.find((item) => item.id === appId);

      if (existingWindow) {
        return currentWindows.map((item) =>
          item.id === appId
            ? { ...item, minimized: false, zIndex: nextZIndex }
            : item,
        );
      }

      const offset = (currentWindows.length % 5) * 26;
      return [
        ...currentWindows,
        {
          id: appId,
          title: definition.title,
          bounds: {
            ...definition.bounds,
            x: definition.bounds.x + offset,
            y: definition.bounds.y + offset,
          },
          minimized: false,
          maximized: false,
          zIndex: nextZIndex,
        },
      ];
    });
  }

  function focusWindow(windowId) {
    const nextZIndex = getNextZIndex();
    setActiveWindowId(windowId);
    setWindows((currentWindows) =>
      currentWindows.map((item) =>
        item.id === windowId ? { ...item, zIndex: nextZIndex } : item,
      ),
    );
  }

  function updateWindowBounds(windowId, bounds) {
    setWindows((currentWindows) =>
      currentWindows.map((item) =>
        item.id === windowId ? { ...item, bounds } : item,
      ),
    );
  }

  function minimizeWindow(windowId) {
    setWindows((currentWindows) =>
      currentWindows.map((item) =>
        item.id === windowId ? { ...item, minimized: true } : item,
      ),
    );
  }

  function restoreWindow(windowId) {
    const nextZIndex = getNextZIndex();
    setActiveWindowId(windowId);
    setWindows((currentWindows) =>
      currentWindows.map((item) =>
        item.id === windowId
          ? { ...item, minimized: false, zIndex: nextZIndex }
          : item,
      ),
    );
  }

  function toggleMaximizeWindow(windowId) {
    const nextZIndex = getNextZIndex();
    setActiveWindowId(windowId);
    setWindows((currentWindows) =>
      currentWindows.map((item) =>
        item.id === windowId
          ? { ...item, maximized: !item.maximized, zIndex: nextZIndex }
          : item,
      ),
    );
  }

  function closeWindow(windowId) {
    setWindows((currentWindows) =>
      currentWindows.filter((item) => item.id !== windowId),
    );

    if (activeWindowId === windowId) {
      setActiveWindowId(null);
    }
  }

  function rebootDesktop() {
    setWindows([]);
    setActiveWindowId(null);
    setLoggedOff(false);
    setBooted(false);
  }

  function startLogOff() {
    setBlueScreenActive(false);
    setShuttingDown(true);
    setWindows([]);
    setActiveWindowId(null);

    window.setTimeout(() => {
      setShuttingDown(false);
      setLoggedOff(true);
      setBooted(false);
    }, LOGOFF_DURATION_MS);
  }

  function login() {
    setLoggedOff(false);
    setBooted(false);
  }

  function triggerBlueScreen() {
    setBlueScreenActive(true);
    setWindows([]);
    setActiveWindowId(null);

    const sound = new Audio('/error.mp3');
    sound.muted = soundMuted;
    sound.volume = 0.85;
    sound.play().catch(() => {
      // Browsers can block playback if the interaction is not trusted.
    });
  }

  return (
    <main className="h-screen w-screen overflow-hidden bg-black text-white">
      <BootScreen hidden={booted || loggedOff || shuttingDown} />
      <Desktop
        active={booted && !loggedOff && !shuttingDown}
        soundMuted={soundMuted}
        onOpenWindow={openWindow}
      />
      {booted && !loggedOff && !shuttingDown && !blueScreenActive && (
        <div className="pointer-events-none fixed inset-0 z-20">
          <AnimatePresence>
            {windows
              .filter((windowItem) => !windowItem.minimized)
              .map((windowItem) => (
                <XPWindow
                  key={windowItem.id}
                  windowData={windowItem}
                  active={windowItem.id === activeWindowId}
                  onFocus={() => focusWindow(windowItem.id)}
                  onMinimize={() => minimizeWindow(windowItem.id)}
                  onMaximize={() => toggleMaximizeWindow(windowItem.id)}
                  onClose={() => closeWindow(windowItem.id)}
                  onChangeBounds={(bounds) =>
                    updateWindowBounds(windowItem.id, bounds)
                  }
                >
                  <WindowContent
                    appId={windowItem.id}
                    active={windowItem.id === activeWindowId}
                    onOpenWindow={openWindow}
                  />
                </XPWindow>
              ))}
          </AnimatePresence>
        </div>
      )}
      {booted && !loggedOff && !shuttingDown && !blueScreenActive && (
        <Taskbar
          soundMuted={soundMuted}
          openWindows={windows}
          activeWindowId={activeWindowId}
          onOpenWindow={openWindow}
          onRestoreWindow={restoreWindow}
          onFocusWindow={focusWindow}
          onToggleSound={() => setSoundMuted((muted) => !muted)}
          retroMode={retroMode}
          onToggleRetroMode={() => setRetroMode((enabled) => !enabled)}
          onShutdown={startLogOff}
        />
      )}
      <LoginScreen active={loggedOff && !shuttingDown} onLogin={login} />
      <BlueScreen active={blueScreenActive} />
      <ShutdownScreen active={shuttingDown} />
      <RetroOverlay active={retroMode} />
    </main>
  );
}
