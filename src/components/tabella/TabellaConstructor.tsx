import React, { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Trash2, RotateCw, QrCode, Plus } from 'lucide-react';
import { HandDrawnOval } from './TabellaShapes';

type TableKind = 'round-2' | 'square-4' | 'booth-6' | 'majlis-8' | 'terrace-4' | 'bar-3';

interface FloorItem {
  id: string;
  kind: TableKind;
  label: string;
  x: number; // % of canvas width
  y: number; // % of canvas height
  rotation: number;
}

const CATALOG_SHAPES: { kind: TableKind; name: string; defaultLabel: string }[] = [
  { kind: 'round-2', name: '2-Seat Round', defaultLabel: 'T-02' },
  { kind: 'square-4', name: '4-Seat Square', defaultLabel: 'T-04' },
  { kind: 'booth-6', name: '6-Seat Dining', defaultLabel: 'T-06' },
  { kind: 'majlis-8', name: 'Majlis Lounge', defaultLabel: 'Majlis' },
  { kind: 'terrace-4', name: 'Terrace Patio', defaultLabel: 'Terrace' },
  { kind: 'bar-3', name: 'Espresso Bar', defaultLabel: 'Bar' },
];

function ArchitecturalTableSvg({ kind }: { kind: TableKind }) {
  const stroke = '#1A2420';
  const fill = '#FFFFFF';
  const chair = '#CFE4DA';

  switch (kind) {
    case 'round-2':
      return (
        <svg viewBox="0 0 90 90" className="w-full h-full" aria-hidden="true">
          <circle cx="45" cy="14" r="7" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <circle cx="45" cy="76" r="7" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <circle cx="45" cy="45" r="21" fill={fill} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'square-4':
      return (
        <svg viewBox="0 0 96 96" className="w-full h-full" aria-hidden="true">
          <rect x="34" y="8" width="28" height="10" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="34" y="78" width="28" height="10" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="8" y="34" width="10" height="28" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="78" y="34" width="10" height="28" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="24" y="24" width="48" height="48" rx="10" fill={fill} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'booth-6':
      return (
        <svg viewBox="0 0 120 88" className="w-full h-full" aria-hidden="true">
          <rect x="20" y="6" width="22" height="10" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="49" y="6" width="22" height="10" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="78" y="6" width="22" height="10" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="20" y="72" width="22" height="10" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="49" y="72" width="22" height="10" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="78" y="72" width="22" height="10" rx="4" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="14" y="22" width="92" height="44" rx="10" fill={fill} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'majlis-8':
      return (
        <svg viewBox="0 0 120 96" className="w-full h-full" aria-hidden="true">
          <path
            d="M12 22 C12 14 18 10 26 10 H94 C102 10 108 14 108 22 V68 C108 74 103 78 96 78 H86 V32 H34 V78 H24 C17 78 12 74 12 68 Z"
            fill={chair}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect x="42" y="42" width="36" height="36" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'terrace-4':
      return (
        <svg viewBox="0 0 96 96" className="w-full h-full" aria-hidden="true">
          <circle cx="24" cy="24" r="7" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <circle cx="72" cy="24" r="7" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <circle cx="24" cy="72" r="7" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <circle cx="72" cy="72" r="7" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <circle cx="48" cy="48" r="24" fill={fill} stroke={stroke} strokeWidth="2" />
          <circle cx="48" cy="48" r="5" fill="#01A369" />
        </svg>
      );
    case 'bar-3':
    default:
      return (
        <svg viewBox="0 0 120 76" className="w-full h-full" aria-hidden="true">
          <circle cx="28" cy="58" r="8" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <circle cx="60" cy="58" r="8" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <circle cx="92" cy="58" r="8" fill={chair} stroke={stroke} strokeWidth="1.5" />
          <rect x="12" y="14" width="96" height="28" rx="14" fill={fill} stroke={stroke} strokeWidth="2" />
        </svg>
      );
  }
}

export function TabellaConstructor() {
  const titleRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, amount: 0.3 });

  const [tables, setTables] = useState<FloorItem[]>([
    { id: 't1', kind: 'square-4', label: 'T-01', x: 18, y: 58, rotation: 0 },
    { id: 't2', kind: 'majlis-8', label: 'Majlis 1', x: 46, y: 62, rotation: 0 },
    { id: 't3', kind: 'terrace-4', label: 'Terrace 2', x: 30, y: 26, rotation: 0 },
  ]);
  const [selectedId, setSelectedId] = useState<string | null>('t2');

  const addTableFromLibrary = (kind: TableKind, defaultLabel: string) => {
    const id = `t-${Date.now()}`;
    const offset = (tables.length % 5) * 6;
    const newItem: FloorItem = {
      id,
      kind,
      label: `${defaultLabel} ${tables.length + 1}`,
      x: 24 + offset,
      y: 38 + (tables.length % 3) * 14,
      rotation: 0,
    };
    setTables((prev) => [...prev, newItem]);
    setSelectedId(id);
  };

  const deleteTable = (id: string) => {
    setTables((prev) => prev.filter((item) => item.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const rotateTable = (id: string) => {
    setTables((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, rotation: (item.rotation + 45) % 360 } : item
      )
    );
  };

  const renameTable = (id: string, label: string) => {
    setTables((prev) =>
      prev.map((item) => (item.id === id ? { ...item, label } : item))
    );
  };

  const startDragging = (e: React.PointerEvent, id: string) => {
    e.stopPropagation();
    setSelectedId(id);
    const container = canvasRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const current = tables.find((t) => t.id === id);
    if (!current) return;

    const origX = current.x;
    const origY = current.y;

    const onMove = (ev: PointerEvent) => {
      const dxPct = ((ev.clientX - startX) / rect.width) * 100;
      const dyPct = ((ev.clientY - startY) / rect.height) * 100;
      const clampedX = Math.max(8, Math.min(72, origX + dxPct));
      const clampedY = Math.max(14, Math.min(82, origY + dyPct));
      setTables((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, x: clampedX, y: clampedY } : item
        )
      );
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <section id="tb-constructor" className="py-8 sm:py-12 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div
          ref={canvasRef}
          onClick={() => setSelectedId(null)}
          className="tb-clip-horizontal relative bg-[#ECF4F0] min-h-[600px] sm:min-h-[640px] p-5 sm:p-10 flex flex-col justify-between overflow-hidden select-none"
        >
          {/* Subtle architectural floor grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(26,36,32,0.16) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
            aria-hidden="true"
          />

          {/* Centered Title Stack matching Tabella Constructor */}
          <div
            ref={titleRef}
            className="relative z-10 max-w-[38rem] mx-auto text-center pt-4 sm:pt-8 pointer-events-none"
          >
            <div className="relative inline-block">
              <HandDrawnOval
                active={inView}
                strokeColor="#01A369"
                delay={0.3}
                className="absolute -left-5 -bottom-2 w-[7.3rem] h-[3.05rem]"
              />
              <span className="relative z-10 font-tb text-base font-medium text-[#1A2420]">
                Constructor
              </span>
            </div>
            <h2 className="tb-title-h2 capitalize text-[#1A2420] mt-4 text-balance">
              Create your own restaurant QR floor plan
            </h2>
            <p className="mt-2 font-caveat text-xl text-[#017A4F]">
              Drag tables anywhere, rename zones, or click to add from library
            </p>
          </div>

          {/* Live Draggable Floor Plan Elements + Right Table Library */}
          <div className="relative z-20 flex-1 flex flex-col lg:flex-row items-stretch justify-between gap-6 mt-6">
            {/* Interactive Canvas Space */}
            <div className="relative flex-1 min-h-[320px] sm:min-h-[360px]">
              {tables.map((item) => {
                const isSelected = selectedId === item.id;
                return (
                  <div
                    key={item.id}
                    onPointerDown={(e) => startDragging(e, item.id)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(item.id);
                    }}
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                      transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
                      touchAction: 'none',
                    }}
                    className={`absolute w-[118px] sm:w-[152px] h-[96px] sm:h-[124px] cursor-grab active:cursor-grabbing rounded-xl transition-shadow ${
                      isSelected
                        ? 'ring-2 ring-dashed ring-[#01A369] bg-white/45 shadow-md z-30'
                        : 'hover:bg-white/30 z-20'
                    }`}
                  >
                    <ArchitecturalTableSvg kind={item.kind} />

                    {/* Editable Table Label in Center */}
                    <input
                      type="text"
                      value={item.label}
                      aria-label={`Table name ${item.label}`}
                      onPointerDown={(e) => e.stopPropagation()}
                      onChange={(e) => renameTable(item.id, e.target.value)}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[72px] bg-[#ECF4F0]/90 rounded px-1.5 py-0.5 text-center text-[11px] font-semibold text-[#1A2420] border border-[#1A2420]/10 focus:outline-none focus:border-[#01A369]"
                    />

                    {/* Live QR Badge */}
                    <span className="absolute -top-2.5 right-1 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#101A16] text-[#6FE6AF] text-[9px] font-semibold shadow-xs pointer-events-none">
                      <QrCode className="w-2.5 h-2.5" />
                      <span>QR</span>
                    </span>

                    {/* Selected Controls (Rotate + Delete) */}
                    {isSelected && (
                      <>
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            rotateTable(item.id);
                          }}
                          title="Rotate 45°"
                          aria-label="Rotate table"
                          className="absolute -top-3 -left-3 w-7 h-7 rounded-full bg-white border border-[#1A2420]/15 text-[#1A2420] hover:bg-[#6FE6AF] flex items-center justify-center shadow-sm cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteTable(item.id);
                          }}
                          title="Remove table"
                          aria-label="Delete table"
                          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-md bg-[#DFEBE5] hover:bg-[#6FE6AF] text-[#1A2420] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Table Library Panel matching Tabella _catalog-wrap */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="lg:w-[17rem] shrink-0 self-end w-full rounded-[0.75rem] bg-[#F8FCFA] p-4 sm:p-5 shadow-[0_12px_36px_rgba(16,26,22,0.06)] border border-[#1A2420]/8"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-tb text-xs font-bold uppercase tracking-wide text-[#1A2420]">
                  Table Library
                </span>
                <span className="text-[11px] font-medium text-[#017A4F]">Tap to add</span>
              </div>

              <div className="grid grid-cols-3 lg:grid-cols-2 gap-2">
                {CATALOG_SHAPES.map((shape) => (
                  <button
                    key={shape.kind}
                    type="button"
                    onClick={() => addTableFromLibrary(shape.kind, shape.defaultLabel)}
                    className="group relative rounded-[0.45rem] bg-[#ECF4F0] hover:bg-[#6FE6AF]/35 p-2 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer border border-transparent hover:border-[#01A369]/40"
                  >
                    <div className="w-12 h-10">
                      <ArchitecturalTableSvg kind={shape.kind} />
                    </div>
                    <span className="text-[10px] font-medium text-[#1A2420]/80 truncate max-w-full">
                      {shape.name}
                    </span>
                    <Plus className="w-3 h-3 text-[#01A369] opacity-0 group-hover:opacity-100 absolute top-1.5 right-1.5 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
