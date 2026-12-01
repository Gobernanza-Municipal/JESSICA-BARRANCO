import React, { useCallback, useState } from 'react';
import { Check, Copy, Crosshair, Redo2, Trash2, Undo2, X } from 'lucide-react';

export function useDrawPoints() {
  const [drawnPoints, setDrawnPoints] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [copied, setCopied] = useState(false);

  const addPoint = useCallback((lat, lng) => {
    setDrawnPoints((p) => [...p, [Number(lat.toFixed(6)), Number(lng.toFixed(6))]]);
    setRedoStack([]);
  }, []);

  const onUndo = () => {
    if (!drawnPoints.length) return;
    setRedoStack((r) => [...r, drawnPoints[drawnPoints.length - 1]]);
    setDrawnPoints((p) => p.slice(0, -1));
  };

  const onRedo = () => {
    if (!redoStack.length) return;
    setDrawnPoints((p) => [...p, redoStack[redoStack.length - 1]]);
    setRedoStack((r) => r.slice(0, -1));
  };

  const onRemove = (idx) => setDrawnPoints((p) => p.filter((_, i) => i !== idx));

  const onClear = () => {
    setDrawnPoints([]);
    setRedoStack([]);
  };

  const onCopy = async () => {
    if (!drawnPoints.length) return;
    const text = `[\n${drawnPoints.map(([a, b]) => `  [${a}, ${b}]`).join(',\n')}\n]`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return { drawnPoints, redoStack, copied, addPoint, onUndo, onRedo, onRemove, onClear, onCopy };
}

export function MapBoundaryLegend({ boundaries, visible }) {
  if (!visible || !boundaries?.length) return null;
  return (
    <div
      aria-label="Leyenda de perímetros trazados"
      className="absolute bottom-14 left-3 z-[400] hidden rounded-xl border border-white/20 bg-[#072C45]/90 p-2.5 text-[10px] text-white shadow-lg backdrop-blur-md sm:block"
    >
      <p className="mb-1.5 font-extrabold uppercase tracking-wider text-[#FFBF08]">Perímetros trazados</p>
      <div className="space-y-1 text-white/90">
        {boundaries.map((b) => (
          <div key={b.id} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              style={{ borderColor: b.color }}
              className="h-0 w-4 shrink-0 border-t-2 border-dashed"
            />
            <span>{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MapDrawOverlay({ isDrawing, draw }) {
  if (!isDrawing && draw.drawnPoints.length === 0) return null;
  return (
    <div className="absolute bottom-14 right-3 z-[400] w-80 max-w-[calc(100%-1.5rem)] rounded-xl border border-[#38BDF8]/50 bg-[#072C45]/95 p-3 text-[11px] text-white shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between gap-2">
        <span className="font-extrabold text-[#38BDF8]">Puntos ({draw.drawnPoints.length})</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={draw.onUndo}
            disabled={!draw.drawnPoints.length}
            title="Retroceder un punto"
            aria-label="Retroceder un punto"
            className="rounded-md bg-white/10 p-1 text-white transition hover:bg-white/20 disabled:opacity-35"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={draw.onRedo}
            disabled={!draw.redoStack.length}
            title="Avanzar un punto"
            aria-label="Avanzar un punto"
            className="rounded-md bg-white/10 p-1 text-white transition hover:bg-white/20 disabled:opacity-35"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={draw.onClear}
            disabled={!draw.drawnPoints.length && !draw.redoStack.length}
            title="Limpiar todo"
            aria-label="Limpiar todo"
            className="rounded-md bg-white/10 p-1 text-white transition hover:bg-red-500/80 disabled:opacity-35"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={draw.onCopy}
            disabled={!draw.drawnPoints.length}
            className="inline-flex items-center gap-1 rounded-md bg-[#FFBF08] px-2.5 py-1 text-[10px] font-extrabold text-[#072C45] transition hover:bg-[#e5ab00] disabled:opacity-35"
          >
            {draw.copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            <span>{draw.copied ? '¡Copiado!' : 'Copiar'}</span>
          </button>
        </div>
      </div>
      {draw.drawnPoints.length === 0 ? (
        <p className="mt-2 rounded-lg border border-white/10 bg-[#041d2e] px-2.5 py-2 text-[10px] text-slate-300">
          Haz clic en el mapa para ir agregando puntos uno por uno.
        </p>
      ) : (
        <ol className="mt-2 max-h-32 space-y-1 overflow-y-auto rounded-lg border border-white/15 bg-[#041d2e] p-2 font-mono text-[10px] text-[#7DD3FC]">
          {draw.drawnPoints.map(([lat, lng], idx) => (
            <li
              key={`${idx}-${lat}-${lng}`}
              className="flex items-center justify-between gap-2 rounded px-1 py-0.5 hover:bg-white/5"
            >
              <span className="truncate">
                <strong className="text-[#FFBF08]">{idx + 1}.</strong> [{lat}, {lng}]
              </span>
              <button
                type="button"
                onClick={() => draw.onRemove(idx)}
                title={`Quitar punto ${idx + 1}`}
                aria-label={`Quitar punto ${idx + 1}`}
                className="shrink-0 rounded p-0.5 text-slate-400 transition hover:bg-red-500/20 hover:text-red-300"
              >
                <X className="h-3 w-3" />
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function MapRecenterBar({ onRecenter }) {
  return (
    <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-start gap-2">
      <button
        type="button"
        onClick={onRecenter}
        className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-[#072C45]/90 px-3 py-1.5 text-[11px] font-bold text-white shadow-md backdrop-blur-sm transition hover:bg-[#126EA1]"
      >
        <Crosshair className="h-3.5 w-3.5 text-[#FFBF08]" aria-hidden="true" />
        <span>Ver todo Barranco</span>
      </button>
    </div>
  );
}
