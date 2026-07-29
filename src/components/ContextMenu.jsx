import { useEffect, useState } from 'react';

const MENU_WIDTH = 178;
const MENU_HEIGHT = 132;

const menuItems = [
  { label: 'View' },
  { label: 'Sort By' },
  { label: 'Refresh' },
  { label: 'Delete' },
  { type: 'separator' },
  { label: 'Properties' },
];

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function ContextMenu({
  onView,
  onSort,
  onRefresh,
  onDelete,
  onProperties,
}) {
  const [position, setPosition] = useState(null);

  useEffect(() => {
    function openMenu(event) {
      event.preventDefault();
      setPosition({
        x: clamp(event.clientX, 4, window.innerWidth - MENU_WIDTH - 4),
        y: clamp(event.clientY, 4, window.innerHeight - MENU_HEIGHT - 4),
      });
    }

    function closeMenu() {
      setPosition(null);
    }

    document.addEventListener('contextmenu', openMenu);
    document.addEventListener('pointerdown', closeMenu);
    document.addEventListener('keydown', closeMenu);

    return () => {
      document.removeEventListener('contextmenu', openMenu);
      document.removeEventListener('pointerdown', closeMenu);
      document.removeEventListener('keydown', closeMenu);
    };
  }, []);

  if (!position) return null;

  function runAction(label) {
    const actions = {
      View: onView,
      'Sort By': onSort,
      Refresh: onRefresh,
      Delete: onDelete,
      Properties: onProperties,
    };

    actions[label]?.();
    setPosition(null);
  }

  return (
    <div
      className="fixed z-[60] w-[178px] border-b border-r border-b-[#716f64] border-r-[#716f64] border-l-white border-t-white bg-[#ece9d8] py-1 font-xp text-[13px] text-[#111] shadow-[2px_3px_8px_rgba(0,0,0,0.35)]"
      style={{ left: position.x, top: position.y }}
      role="menu"
      onPointerDown={(event) => event.stopPropagation()}
      onContextMenu={(event) => event.preventDefault()}
    >
      {menuItems.map((item) => {
        if (item.type === 'separator') {
          return <div key="separator" className="my-1 h-px bg-[#d6d3c7]" />;
        }

        return (
          <button
            key={item.label}
            type="button"
            className="flex w-full items-center px-6 py-1 text-left hover:bg-[#316ac5] hover:text-white"
            role="menuitem"
            onClick={() => runAction(item.label)}
          >
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
