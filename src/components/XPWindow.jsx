import { useRef } from 'react';
import { motion } from 'framer-motion';

const TASKBAR_HEIGHT = 40;
const TITLEBAR_HEIGHT = 30;
const MIN_WIDTH = 280;
const MIN_HEIGHT = 190;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getViewportBounds() {
  return {
    width: window.innerWidth,
    height: window.innerHeight - TASKBAR_HEIGHT,
  };
}

function WindowButton({ label, children, variant = 'blue', onClick }) {
  const buttonClass =
    variant === 'close'
      ? 'border-[#ffb1aa] bg-gradient-to-b from-[#ff8b82] via-[#e3423b] to-[#b71510] text-white hover:from-[#ff9c95] hover:via-[#f0524b] hover:to-[#c51b15]'
      : 'border-[#b8d7ff] bg-gradient-to-b from-[#73b4ff] via-[#1f69e5] to-[#0045b8] text-white hover:from-[#86c1ff] hover:via-[#2f78f2] hover:to-[#0053cc]';

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={(event) => event.stopPropagation()}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      className={`grid h-5 w-6 place-items-center rounded-sm border text-[12px] font-bold leading-none shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_1px_1px_rgba(0,0,0,0.35)] active:brightness-90 ${buttonClass}`}
    >
      {children}
    </button>
  );
}

export default function XPWindow({
  windowData,
  active,
  children,
  onFocus,
  onMinimize,
  onMaximize,
  onClose,
  onChangeBounds,
}) {
  const dragRef = useRef(null);

  const maximizedStyle = {
    left: 6,
    top: 6,
    width: 'calc(100vw - 12px)',
    height: `calc(100vh - ${TASKBAR_HEIGHT + 12}px)`,
  };

  const windowStyle = windowData.maximized
    ? maximizedStyle
    : {
        left: windowData.bounds.x,
        top: windowData.bounds.y,
        width: windowData.bounds.width,
        height: windowData.bounds.height,
      };

  function beginDrag(event) {
    if (windowData.maximized || event.button !== 0) return;

    onFocus();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      type: 'move',
      pointerId: event.pointerId,
      captureTarget: event.currentTarget,
      startX: event.clientX,
      startY: event.clientY,
      startBounds: windowData.bounds,
    };
  }

  function beginResize(event, corner) {
    if (windowData.maximized || event.button !== 0) return;

    onFocus();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      type: 'resize',
      corner,
      pointerId: event.pointerId,
      captureTarget: event.currentTarget,
      startX: event.clientX,
      startY: event.clientY,
      startBounds: windowData.bounds,
    };
  }

  function handlePointerMove(event) {
    const action = dragRef.current;
    if (!action || action.pointerId !== event.pointerId) return;

    const viewport = getViewportBounds();
    const dx = event.clientX - action.startX;
    const dy = event.clientY - action.startY;

    if (action.type === 'move') {
      const nextX = clamp(
        action.startBounds.x + dx,
        0,
        Math.max(0, viewport.width - action.startBounds.width),
      );
      const nextY = clamp(
        action.startBounds.y + dy,
        0,
        Math.max(0, viewport.height - TITLEBAR_HEIGHT),
      );

      onChangeBounds({
        ...action.startBounds,
        x: nextX,
        y: nextY,
      });
      return;
    }

    let nextX = action.startBounds.x;
    let nextY = action.startBounds.y;
    let nextWidth = action.startBounds.width;
    let nextHeight = action.startBounds.height;

    if (action.corner.includes('e')) {
      nextWidth = clamp(
        action.startBounds.width + dx,
        MIN_WIDTH,
        viewport.width - action.startBounds.x,
      );
    }

    if (action.corner.includes('s')) {
      nextHeight = clamp(
        action.startBounds.height + dy,
        MIN_HEIGHT,
        viewport.height - action.startBounds.y,
      );
    }

    if (action.corner.includes('w')) {
      const maxDelta = action.startBounds.width - MIN_WIDTH;
      const boundedDx = clamp(dx, -action.startBounds.x, maxDelta);
      nextX = action.startBounds.x + boundedDx;
      nextWidth = action.startBounds.width - boundedDx;
    }

    if (action.corner.includes('n')) {
      const maxDelta = action.startBounds.height - MIN_HEIGHT;
      const boundedDy = clamp(dy, -action.startBounds.y, maxDelta);
      nextY = action.startBounds.y + boundedDy;
      nextHeight = action.startBounds.height - boundedDy;
    }

    onChangeBounds({
      x: nextX,
      y: nextY,
      width: nextWidth,
      height: nextHeight,
    });
  }

  function endPointerAction(event) {
    const action = dragRef.current;
    if (!action || action.pointerId !== event.pointerId) return;

    if (action.captureTarget?.hasPointerCapture?.(event.pointerId)) {
      action.captureTarget.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
  }

  return (
    <motion.section
      className="pointer-events-auto absolute flex min-h-48 min-w-72 flex-col overflow-hidden rounded-t-lg border-2 border-[#0058e6] bg-[#ece9d8] font-xp text-[#111] shadow-[3px_5px_18px_rgba(0,0,0,0.45)]"
      style={{ ...windowStyle, zIndex: windowData.zIndex }}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.88, opacity: 0, y: 22 }}
      transition={{
        type: 'spring',
        stiffness: 420,
        damping: 30,
        mass: 0.7,
      }}
      onPointerDown={onFocus}
      onPointerMove={handlePointerMove}
      onPointerUp={endPointerAction}
      onPointerCancel={endPointerAction}
    >
      <header
        className={`flex h-[30px] cursor-move items-center justify-between rounded-t-md px-2 text-white ${
          active
            ? 'bg-[linear-gradient(to_right,#0058e6,#3a93ff,#0058e6)]'
            : 'bg-[linear-gradient(to_right,#6e8ecf,#9bb9e9,#6e8ecf)]'
        }`}
        onPointerDown={beginDrag}
        onDoubleClick={onMaximize}
      >
        <h2 className="truncate text-sm font-bold shadow-xp-label">
          {windowData.title}
        </h2>

        <div className="ml-2 flex items-center gap-1">
          <WindowButton label="Minimize" onClick={onMinimize}>
            _
          </WindowButton>
          <WindowButton
            label={windowData.maximized ? 'Restore' : 'Maximize'}
            onClick={onMaximize}
          >
            {windowData.maximized ? '##' : '[]'}
          </WindowButton>
          <WindowButton label="Close" variant="close" onClick={onClose}>
            X
          </WindowButton>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-hidden border-t-2 border-[#0058e6]">
        {children}
      </div>

      {!windowData.maximized && (
        <>
          <span
            className="absolute left-0 top-0 h-3 w-3 cursor-nwse-resize"
            onPointerDown={(event) => beginResize(event, 'nw')}
          />
          <span
            className="absolute right-0 top-0 h-3 w-3 cursor-nesw-resize"
            onPointerDown={(event) => beginResize(event, 'ne')}
          />
          <span
            className="absolute bottom-0 left-0 h-3 w-3 cursor-nesw-resize"
            onPointerDown={(event) => beginResize(event, 'sw')}
          />
          <span
            className="absolute bottom-0 right-0 h-3 w-3 cursor-nwse-resize"
            onPointerDown={(event) => beginResize(event, 'se')}
          />
        </>
      )}
    </motion.section>
  );
}
