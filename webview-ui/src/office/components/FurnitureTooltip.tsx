import { useEffect, useState } from 'react';

import { getLocale } from '../../i18n.js';
import type { OfficeState } from '../engine/officeState.js';
import { getCatalogEntry } from '../layout/furnitureCatalog.js';
import { TILE_SIZE } from '../types.js';

interface FurnitureTooltipProps {
  officeState: OfficeState;
  containerRef: React.RefObject<HTMLDivElement | null>;
  zoom: number;
  panRef: React.RefObject<{ x: number; y: number }>;
}

/** Chinese names for special furniture items (skip generic ones) */
const FURNITURE_NAMES: Record<string, string> = {
  WATER_DISPENSER: '桶装饮水机',
  CUBICLE_DESK: '格子间工位',
  FOLDING_BED: '午休折叠床',
  SLOGAN_BANNER: '企业文化标语',
  FILE_CABINET: '铁皮文件柜',
  GREEN_RADISH: '绿萝',
  TAKEOUT_BAG: '外卖袋',
  THERMOS_CUP: '保温杯',
  CARD_READER: '门禁打卡机',
  PROJECTOR_SCREEN: '投影幕布',
  BUBBLE_TEA: '奶茶',
  RED_LANTERN: '红灯笼',
  JINQI: '锦旗（奋斗）',
  BUBBLE_996: '996',
  COFFEE: '咖啡',
  WHITEBOARD: '白板',
  CLOCK: '挂钟',
};

/** Furniture types that show special info on click */
const CLICKABLE_TYPES = new Set(['CLOCK']);

/** Get formatted time — use local system time, label adapts to locale */
function getClockTime(): { time: string; label: string } {
  const isZh = getLocale() === 'zh-CN';
  const now = new Date();
  const offset = -now.getTimezoneOffset();
  const sign = offset >= 0 ? '+' : '-';
  const absH = Math.floor(Math.abs(offset) / 60);
  const absM = Math.abs(offset) % 60;
  const tz =
    absM > 0 ? `UTC${sign}${absH}:${absM.toString().padStart(2, '0')}` : `UTC${sign}${absH}`;

  const label = isZh ? `北京时间 (${tz})` : `Local Time (${tz})`;

  const h = now.getHours().toString().padStart(2, '0');
  const m = now.getMinutes().toString().padStart(2, '0');
  const s = now.getSeconds().toString().padStart(2, '0');
  const y = now.getFullYear();
  const mo = (now.getMonth() + 1).toString().padStart(2, '0');
  const d = now.getDate().toString().padStart(2, '0');

  if (isZh) {
    const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
    const w = weekdays[now.getDay()];
    return { time: `${y}/${mo}/${d} 周${w} ${h}:${m}:${s}`, label };
  }
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const w = weekdays[now.getDay()];
  return { time: `${y}/${mo}/${d} ${w} ${h}:${m}:${s}`, label };
}

export function FurnitureTooltip({
  officeState,
  containerRef,
  zoom,
  panRef,
}: FurnitureTooltipProps) {
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [clockInfo, setClockInfo] = useState<{ time: string; label: string } | null>(null);
  const [clockPos, setClockPos] = useState<{ x: number; y: number } | null>(null);

  // Tick clock display every second when shown
  useEffect(() => {
    if (!clockInfo) return;
    const interval = setInterval(() => {
      setClockInfo(getClockTime());
    }, 1000);
    return () => clearInterval(interval);
  }, [clockInfo]);

  // Helper: convert screen coords to tile and find furniture
  const screenToFurniture = (
    e: MouseEvent,
    el: HTMLElement,
  ): { baseType: string; name: string | null } | null => {
    const rect = el.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const canvasW = Math.round(rect.width * dpr);
    const canvasH = Math.round(rect.height * dpr);
    const layout = officeState.getLayout();
    const mapW = layout.cols * TILE_SIZE * zoom;
    const mapH = layout.rows * TILE_SIZE * zoom;
    const deviceOffsetX = Math.floor((canvasW - mapW) / 2) + Math.round(panRef.current.x);
    const deviceOffsetY = Math.floor((canvasH - mapH) / 2) + Math.round(panRef.current.y);
    const screenX = (e.clientX - rect.left) * dpr;
    const screenY = (e.clientY - rect.top) * dpr;
    const worldX = (screenX - deviceOffsetX) / zoom;
    const worldY = (screenY - deviceOffsetY) / zoom;
    const tileCol = Math.floor(worldX / TILE_SIZE);
    const tileRow = Math.floor(worldY / TILE_SIZE);

    for (const f of layout.furniture) {
      const entry = getCatalogEntry(f.type);
      const fw = entry ? entry.footprintW : 1;
      const fh = entry ? entry.footprintH : 1;
      if (tileCol >= f.col && tileCol < f.col + fw && tileRow >= f.row && tileRow < f.row + fh) {
        const baseType = f.type.replace(/_(FRONT|BACK|SIDE|LEFT|RIGHT|OFF|ON[_\d]*)$/i, '');
        const name = FURNITURE_NAMES[baseType] ?? FURNITURE_NAMES[f.type] ?? null;
        return { baseType, name };
      }
    }
    return null;
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      try {
        const hit = screenToFurniture(e, el);
        const rect = el.getBoundingClientRect();
        if (hit?.name) {
          setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
          setHoveredName(hit.name);
        } else {
          setHoveredName(null);
        }
      } catch {
        // Ignore errors to prevent crashes
      }
    };

    const handleClick = (e: MouseEvent) => {
      try {
        const hit = screenToFurniture(e, el);
        if (!hit) {
          setClockInfo(null);
          return;
        }
        if (CLICKABLE_TYPES.has(hit.baseType)) {
          const rect = el.getBoundingClientRect();
          if (hit.baseType === 'CLOCK') {
            setClockInfo(getClockTime());
            setClockPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
          }
        } else {
          setClockInfo(null);
        }
      } catch {
        // Ignore click errors to prevent crashes
      }
    };

    const handleMouseLeave = () => {
      setHoveredName(null);
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('click', handleClick);
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('click', handleClick);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [containerRef, officeState, zoom, panRef]);

  return (
    <>
      {/* Hover tooltip */}
      {hoveredName && mousePos && (
        <div
          className="absolute pointer-events-none pixel-panel px-6 py-2 whitespace-nowrap"
          style={{
            left: mousePos.x + 12,
            top: mousePos.y - 24,
            zIndex: 45,
            fontSize: '20px',
          }}
        >
          {hoveredName}
        </div>
      )}

      {/* Clock time popup */}
      {clockInfo && clockPos && (
        <div
          className="absolute pixel-panel px-10 py-6 whitespace-nowrap cursor-pointer select-none"
          style={{
            left: clockPos.x - 60,
            top: clockPos.y - 50,
            zIndex: 46,
            fontSize: '14px',
          }}
          onClick={() => setClockInfo(null)}
        >
          <div style={{ fontSize: '11px', opacity: 0.5, marginBottom: 2 }}>{clockInfo.label}</div>
          <div style={{ letterSpacing: '0.5px' }}>{clockInfo.time}</div>
        </div>
      )}
    </>
  );
}
