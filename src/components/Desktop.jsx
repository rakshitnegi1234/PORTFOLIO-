import { useEffect, useMemo, useRef, useState } from 'react';
import ContextMenu from './ContextMenu.jsx';

const desktopIcons = [
  { label: 'My Computer', type: 'image', image: '/My Computer.png', appId: 'computer' },
  { label: 'AI Projects', type: 'image', image: '/Folder Icon.png', appId: 'projects' },
  { label: 'About Me', type: 'notepad', appId: 'about' },
  { label: 'Resume.pdf', type: 'pdf', appId: 'resume' },
  { label: 'Internet Explorer', type: 'image', image: '/Internet Explorer.png', appId: 'browser' },
  { label: 'Games', type: 'image', image: '/Folder Icon.png', appId: 'games' },
  { label: 'Trash', type: 'image', image: '/Recycle Bin.png', appId: 'recycle' },
];

const GRID_LEFT = 16;
const GRID_TOP = 18;
const GRID_STEP_Y = 96;
const ICON_WIDTH = 96;
const ICON_HEIGHT = 82;
const TASKBAR_HEIGHT = 40;

function createInitialIconState() {
  return desktopIcons.map((icon, index) => ({
    ...icon,
    id: icon.appId,
    deleted: false,
    x: GRID_LEFT,
    y: GRID_TOP + index * GRID_STEP_Y,
  }));
}

function snapToGrid(value, origin, step) {
  return origin + Math.round((value - origin) / step) * step;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function Desktop({
  active,
  soundMuted,
  onOpenWindow,
}) {
  const startupPlayedRef = useRef(false);
  const pendingStartupSoundRef = useRef(null);
  const dragRef = useRef(null);
  const desktopRef = useRef(null);
  const clickSuppressRef = useRef(false);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [launchingIcon, setLaunchingIcon] = useState(null);
  const [icons, setIcons] = useState(() => createInitialIconState());
  const [viewMode, setViewMode] = useState('icons');
  const visibleIcons = useMemo(
    () => icons.filter((icon) => !icon.deleted),
    [icons],
  );

  useEffect(() => {
    if (!active) {
      startupPlayedRef.current = false;
      pendingStartupSoundRef.current = null;
      return undefined;
    }

    if (startupPlayedRef.current) return undefined;

    const sound = new Audio('/startup.mp3');
    sound.muted = soundMuted;
    sound.volume = 0.75;
    sound.play().then(() => {
      startupPlayedRef.current = true;
      pendingStartupSoundRef.current = null;
    }).catch(() => {
      pendingStartupSoundRef.current = sound;
      // Browsers can block autoplay until the user interacts with the page.
    });

    return undefined;
  }, [active, soundMuted]);

  useEffect(() => {
    if (!active) return undefined;

    function retryStartupSound() {
      const sound = pendingStartupSoundRef.current;

      if (!sound || startupPlayedRef.current || soundMuted) return;

      sound.muted = false;
      sound.currentTime = 0;
      sound.play().then(() => {
        startupPlayedRef.current = true;
        pendingStartupSoundRef.current = null;
      }).catch(() => {});
    }

    window.addEventListener('pointerdown', retryStartupSound);
    window.addEventListener('keydown', retryStartupSound);

    return () => {
      window.removeEventListener('pointerdown', retryStartupSound);
      window.removeEventListener('keydown', retryStartupSound);
    };
  }, [active, soundMuted]);

  function launchIcon(icon) {
    const iconId = icon.appId;
    setLaunchingIcon(iconId);

    window.setTimeout(() => setLaunchingIcon(null), 180);

    window.setTimeout(() => onOpenWindow(icon.appId), 120);
  }

  function refreshDesktop() {
    setIcons(createInitialIconState());
    setSelectedIcon(null);
    setLaunchingIcon(null);
  }

  function sortIcons() {
    setIcons((currentIcons) => {
      const visibleSorted = currentIcons
        .filter((icon) => !icon.deleted)
        .sort((a, b) => a.label.localeCompare(b.label));

      const positions = visibleSorted.map((_, index) => ({
        x: GRID_LEFT,
        y: GRID_TOP + index * GRID_STEP_Y,
      }));

      return currentIcons.map((icon) => {
        if (icon.deleted) return icon;

        const nextIndex = visibleSorted.findIndex((item) => item.id === icon.id);
        return {
          ...icon,
          ...positions[nextIndex],
        };
      });
    });
  }

  function toggleViewMode() {
    setViewMode((currentMode) => (currentMode === 'icons' ? 'compact' : 'icons'));
  }

  function openProperties() {
    onOpenWindow('computer');
  }

  function deleteSelectedIcon() {
    if (!selectedIcon || selectedIcon === 'recycle') return;

    setIcons((currentIcons) =>
      currentIcons.map((icon) =>
        icon.id === selectedIcon ? { ...icon, deleted: true } : icon,
      ),
    );
    setSelectedIcon(null);
  }

  function beginIconDrag(event, icon) {
    if (event.button !== 0) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      id: icon.id,
      startX: event.clientX,
      startY: event.clientY,
      iconX: icon.x,
      iconY: icon.y,
      moved: false,
    };
  }

  function moveIcon(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      drag.moved = true;
      clickSuppressRef.current = true;
    }

    const maxX = window.innerWidth - ICON_WIDTH - 8;
    const maxY = window.innerHeight - TASKBAR_HEIGHT - ICON_HEIGHT - 8;

    setIcons((currentIcons) =>
      currentIcons.map((icon) =>
        icon.id === drag.id
          ? {
              ...icon,
              x: clamp(drag.iconX + dx, 0, maxX),
              y: clamp(drag.iconY + dy, 0, maxY),
            }
          : icon,
      ),
    );
  }

  function endIconDrag(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const trashIcon = icons.find((icon) => icon.id === 'recycle' && !icon.deleted);
    const draggedIcon = icons.find((icon) => icon.id === drag.id);

    if (
      drag.moved &&
      trashIcon &&
      draggedIcon &&
      draggedIcon.id !== 'recycle' &&
      Math.abs(draggedIcon.x - trashIcon.x) < ICON_WIDTH &&
      Math.abs(draggedIcon.y - trashIcon.y) < ICON_HEIGHT
    ) {
      setIcons((currentIcons) =>
        currentIcons.map((icon) =>
          icon.id === draggedIcon.id ? { ...icon, deleted: true } : icon,
        ),
      );
      setSelectedIcon(null);
    } else if (drag.moved && draggedIcon) {
      const maxX = window.innerWidth - ICON_WIDTH - 8;
      const maxY = window.innerHeight - TASKBAR_HEIGHT - ICON_HEIGHT - 8;
      setIcons((currentIcons) =>
        currentIcons.map((icon) =>
          icon.id === draggedIcon.id
            ? {
                ...icon,
                x: clamp(snapToGrid(icon.x, GRID_LEFT, ICON_WIDTH), 0, maxX),
                y: clamp(snapToGrid(icon.y, GRID_TOP, GRID_STEP_Y), 0, maxY),
              }
            : icon,
        ),
      );
    }

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    dragRef.current = null;
    window.setTimeout(() => {
      clickSuppressRef.current = false;
    }, 0);
  }

  return (
    <section
      ref={desktopRef}
      className={`relative h-screen w-screen bg-cover bg-center bg-no-repeat font-xp transition-opacity duration-1000 ${
        active ? 'opacity-100' : 'opacity-0'
      } ${launchingIcon ? 'cursor-wait' : ''}`}
      style={{ backgroundImage: "url('/bliss.jpg')" }}
      onClick={() => setSelectedIcon(null)}
    >
      <ContextMenu
        onView={toggleViewMode}
        onSort={sortIcons}
        onRefresh={refreshDesktop}
        onDelete={deleteSelectedIcon}
        onProperties={openProperties}
      />

      <div className="absolute inset-0">
        {visibleIcons.map((icon) => {
          const iconId = icon.appId;
          const selected = selectedIcon === iconId;
          const launching = launchingIcon === iconId;
          const content = (
            <>
              <DesktopIconGraphic icon={icon} />
              <span
                className={`max-w-24 px-1 text-center text-[13px] leading-tight text-white shadow-xp-label ${
                  selected ? 'bg-[#1b56b7]' : ''
                }`}
              >
                {icon.label}
              </span>
            </>
          );

          const className =
            'absolute flex w-24 cursor-pointer flex-col items-center gap-1 rounded-sm border border-transparent px-1 py-1 outline-none hover:bg-[#1b56b7]/25 focus:bg-[#1b56b7]/35';

          return (
            <button
              key={icon.label}
              type="button"
              style={{ left: icon.x, top: icon.y }}
              className={`${className} ${
                selected
                  ? 'border-dotted border-white/85 bg-[#1b56b7]/45'
                : ''
              } ${launching ? 'desktop-icon-blink cursor-wait' : ''} ${
                viewMode === 'compact' ? 'scale-90' : ''
              }`}
              onPointerDown={(event) => beginIconDrag(event, icon)}
              onPointerMove={moveIcon}
              onPointerUp={endIconDrag}
              onPointerCancel={endIconDrag}
              onClick={(event) => {
                event.stopPropagation();
                if (clickSuppressRef.current) return;
                setSelectedIcon(iconId);
              }}
              onContextMenu={(event) => {
                event.stopPropagation();
                setSelectedIcon(iconId);
              }}
              onDoubleClick={() => launchIcon(icon)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  launchIcon(icon);
                }
              }}
            >
              {content}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function DesktopIconGraphic({ icon }) {
  if (icon.type === 'image') {
    return (
      <img
        src={icon.image}
        alt=""
        className="h-12 w-12 object-contain drop-shadow-[1px_2px_1px_rgba(0,0,0,0.55)]"
        draggable="false"
      />
    );
  }

  if (icon.type === 'pdf') {
    return (
      <span className="relative grid h-12 w-10 place-items-end rounded-sm border border-[#a8a8a8] bg-white pb-1 text-[10px] font-bold text-white shadow-[1px_2px_1px_rgba(0,0,0,0.45)]">
        <span className="absolute right-0 top-0 h-0 w-0 border-l-[12px] border-t-[12px] border-l-[#ddd] border-t-[#bdbdbd]" />
        <span className="w-full bg-[#c81f1f] py-0.5 text-center">PDF</span>
      </span>
    );
  }

  if (icon.type === 'minesweeper') {
    return (
      <span className="grid h-12 w-12 grid-cols-3 gap-[2px] rounded-sm border-2 border-[#777] bg-[#c0c0c0] p-1 shadow-[1px_2px_1px_rgba(0,0,0,0.45)]">
        {Array.from({ length: 9 }).map((_, index) => (
          <span
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            className={`grid place-items-center border border-b-[#777] border-l-white border-r-[#777] border-t-white text-[8px] font-bold ${
              index === 4 ? 'bg-[#c90000] text-white' : 'bg-[#d7d7d7] text-[#0058e6]'
            }`}
          >
            {index === 4 ? '*' : index === 1 ? '1' : ''}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className="relative h-12 w-10 rounded-sm border border-[#777] bg-[#f7f7ec] shadow-[1px_2px_1px_rgba(0,0,0,0.45)]">
      <span className="absolute left-1 top-1 h-1 w-8 bg-[#7c7c7c]" />
      <span className="absolute left-1 top-3 h-1 w-6 bg-[#7c7c7c]" />
      <span className="absolute bottom-0 left-0 right-0 bg-[#245edb] py-0.5 text-center text-[9px] font-bold text-white">
        TXT
      </span>
    </span>
  );
}
