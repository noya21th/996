import { useEffect, useState } from 'react';

import { CHARACTER_SITTING_OFFSET_PX } from '../../constants.js';
import type { OfficeState } from '../engine/officeState.js';
import { CharacterState, TILE_SIZE } from '../types.js';
import { PORTRAIT_DATA } from './portraitData.js';

interface BadgePopupProps {
  officeState: OfficeState;
  containerRef: React.RefObject<HTMLDivElement | null>;
  zoom: number;
  panRef: React.RefObject<{ x: number; y: number }>;
}

export function BadgePopup({ officeState, containerRef, zoom, panRef }: BadgePopupProps) {
  const [, setTick] = useState(0);
  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      setTick((n) => n + 1);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const selectedId = officeState.selectedAgentId;
  if (selectedId === null) return null;

  const ch = officeState.characters.get(selectedId);
  if (!ch) return null;

  const portraitSrc = PORTRAIT_DATA[ch.palette];
  if (!portraitSrc) return null;

  const el = containerRef.current;
  if (!el) return null;

  const rect = el.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const canvasW = Math.round(rect.width * dpr);
  const canvasH = Math.round(rect.height * dpr);
  const layout = officeState.getLayout();
  const mapW = layout.cols * TILE_SIZE * zoom;
  const mapH = layout.rows * TILE_SIZE * zoom;
  const deviceOffsetX = Math.floor((canvasW - mapW) / 2) + Math.round(panRef.current.x);
  const deviceOffsetY = Math.floor((canvasH - mapH) / 2) + Math.round(panRef.current.y);

  const sittingOffset = ch.state === CharacterState.TYPE ? CHARACTER_SITTING_OFFSET_PX : 0;
  const screenX = (deviceOffsetX + ch.x * zoom) / dpr;
  const screenY = (deviceOffsetY + (ch.y + sittingOffset) * zoom) / dpr;

  return (
    <div
      className="absolute -translate-x-1/2 pointer-events-auto"
      style={{
        left: screenX,
        top: screenY - 220,
        zIndex: 50,
      }}
    >
      <img
        src={portraitSrc}
        alt="badge"
        style={{
          width: 140,
          height: 175,
          imageRendering: 'auto',
          borderRadius: 0,
          boxShadow: 'var(--pixel-shadow)',
        }}
      />
    </div>
  );
}
