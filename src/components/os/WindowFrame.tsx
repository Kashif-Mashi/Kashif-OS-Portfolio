import React, { useRef } from 'react';
import { Maximize2, Minimize2, Minus, X } from 'lucide-react';
import { motion } from 'motion/react';
import { AppId, WindowState } from '../../types/os';
import { AppIcon } from './AppIcon';

interface WindowFrameProps {
  win: WindowState;
  isFocused: boolean;
  onFocus: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  onMove: (id: AppId, x: number, y: number) => void;
  onResize: (id: AppId, width: number, height: number) => void;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  win,
  isFocused,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  onResize,
  children,
}) => {
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const resizeRef = useRef<{
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);

  if (!win.isOpen) return null;

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus(win.id);
    if (win.isMaximized) return;

    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
  };

  const handleTitlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const maxX = Math.max(0, window.innerWidth - 180);
    const maxY = Math.max(44, window.innerHeight - 120);
    const nextX = Math.min(Math.max(-win.width + 180, dragRef.current.origX + dx), maxX);
    const nextY = Math.min(Math.max(42, dragRef.current.origY + dy), maxY);
    onMove(win.id, nextX, nextY);
  };

  const handleTitlePointerUp = () => {
    dragRef.current = null;
  };

  const handleResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    onFocus(win.id);
    if (win.isMaximized) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origW: win.width,
      origH: win.height,
    };
  };

  const handleResizePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!resizeRef.current) return;
    const dx = e.clientX - resizeRef.current.startX;
    const dy = e.clientY - resizeRef.current.startY;
    const nextW = Math.min(window.innerWidth - 24, Math.max(460, resizeRef.current.origW + dx));
    const nextH = Math.min(window.innerHeight - 110, Math.max(340, resizeRef.current.origH + dy));
    onResize(win.id, nextW, nextH);
  };

  const handleResizePointerUp = () => {
    resizeRef.current = null;
  };

  const baseStyle: React.CSSProperties = win.isMaximized
    ? {
        top: 40,
        left: 0,
        right: 0,
        bottom: 72,
        width: 'auto',
        height: 'auto',
        zIndex: win.zIndex,
      }
    : {
        top: win.y,
        left: win.x,
        width: Math.min(win.width, window.innerWidth - 24),
        height: Math.min(win.height, window.innerHeight - 116),
        zIndex: win.zIndex,
      };

  const style: React.CSSProperties = win.isMinimized
    ? { ...baseStyle, display: 'none' }
    : baseStyle;

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.97, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      style={style}
      role="dialog"
      aria-hidden={win.isMinimized || undefined}
      onMouseDown={() => onFocus(win.id)}
      aria-label={win.title}
      className={`fixed flex flex-col bg-[#15171B] border overflow-hidden shadow-2xl ${
        win.isMaximized ? 'rounded-none border-x-0 border-t-0' : 'rounded-2xl'
      } ${isFocused ? 'border-[#3D414B]' : 'border-[#252830]'}`}
    >
      {/* Window Titlebar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerUp}
        onDoubleClick={() => onToggleMaximize(win.id)}
        className={`h-11 px-3.5 flex items-center justify-between border-b shrink-0 select-none cursor-grab active:cursor-grabbing ${
          isFocused
            ? 'bg-[#1A1C21] border-[#2B2E35]'
            : 'bg-[#14161A] border-[#23262D]'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <AppIcon id={win.id} size="sm" className="w-6 h-6 rounded-md" />
          <h2 className="text-xs sm:text-[13px] font-semibold text-[#F3EFE6] truncate">
            {win.title}
          </h2>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-no-click-sound="true"
            onClick={() => onMinimize(win.id)}
            aria-label={`Minimize ${win.title}`}
            title="Minimize"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#918D84] hover:text-[#F3EFE6] hover:bg-[#262931] transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            data-no-click-sound="true"
            onClick={() => onToggleMaximize(win.id)}
            aria-label={win.isMaximized ? `Restore ${win.title}` : `Maximize ${win.title}`}
            title={win.isMaximized ? 'Restore' : 'Maximize'}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#918D84] hover:text-[#F3EFE6] hover:bg-[#262931] transition-colors"
          >
            {win.isMaximized ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            data-no-click-sound="true"
            onClick={() => onClose(win.id)}
            aria-label={`Close ${win.title}`}
            title="Close"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[#918D84] hover:text-[#F3EFE6] hover:bg-[#C85A32] transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Window Body */}
      <div className="flex-1 overflow-y-auto os-scroll bg-[#131518] text-[#F3EFE6] select-text">
        {children}
      </div>

      {/* Bottom-right resize grip */}
      {!win.isMaximized && (
        <div
          onPointerDown={handleResizePointerDown}
          onPointerMove={handleResizePointerMove}
          onPointerUp={handleResizePointerUp}
          title="Resize window"
          className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize flex items-end justify-end p-1 opacity-50 hover:opacity-100"
        >
          <span className="w-2 h-2 border-r-2 border-b-2 border-[#918D84]" />
        </div>
      )}
    </motion.section>
  );
};
