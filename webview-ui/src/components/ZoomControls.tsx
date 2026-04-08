import { useCallback, useEffect, useRef, useState } from 'react';

import {
  CAMERA_PRESET_CLOSEUP_ZOOM,
  CAMERA_PRESET_FOLLOW_ZOOM,
  CAMERA_PRESET_OVERVIEW_ZOOM_FACTOR,
  ZOOM_LEVEL_FADE_DELAY_MS,
  ZOOM_LEVEL_FADE_DURATION_SEC,
  ZOOM_LEVEL_HIDE_DELAY_MS,
  ZOOM_MAX,
  ZOOM_MIN,
} from '../constants.js';
import { t } from '../i18n.js';
import type { OfficeState } from '../office/engine/officeState.js';
import { TILE_SIZE } from '../office/types.js';
import { Button } from './ui/Button.js';

interface ZoomControlsProps {
  zoom: number;
  onZoomChange: (zoom: number) => void;
  officeState: OfficeState;
  panRef: React.MutableRefObject<{ x: number; y: number }>;
  canvasWidth: number;
  canvasHeight: number;
}

export function ZoomControls({
  zoom,
  onZoomChange,
  officeState,
  panRef,
  canvasWidth,
  canvasHeight,
}: ZoomControlsProps) {
  const [showLevel, setShowLevel] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevZoomRef = useRef(zoom);

  const minDisabled = zoom <= ZOOM_MIN;
  const maxDisabled = zoom >= ZOOM_MAX;

  // Show zoom level briefly when zoom changes
  useEffect(() => {
    if (zoom === prevZoomRef.current) return;
    prevZoomRef.current = zoom;

    // Clear existing timers
    if (timerRef.current) clearTimeout(timerRef.current);
    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);

    setShowLevel(true);
    setFadeOut(false);

    // Start fade after delay
    fadeTimerRef.current = setTimeout(() => {
      setFadeOut(true);
    }, ZOOM_LEVEL_FADE_DELAY_MS);

    // Hide completely after delay
    timerRef.current = setTimeout(() => {
      setShowLevel(false);
      setFadeOut(false);
    }, ZOOM_LEVEL_HIDE_DELAY_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, [zoom]);

  // ── Camera presets ────────────────────────────────────────

  const handleOverview = useCallback(() => {
    const layout = officeState.getLayout();
    const mapW = layout.cols * TILE_SIZE;
    const mapH = layout.rows * TILE_SIZE;
    // Calculate zoom to fit entire office in viewport
    const fitZoomW = canvasWidth / mapW;
    const fitZoomH = canvasHeight / mapH;
    const fitZoom = Math.max(
      ZOOM_MIN,
      Math.min(
        ZOOM_MAX,
        Math.floor(Math.min(fitZoomW, fitZoomH) * CAMERA_PRESET_OVERVIEW_ZOOM_FACTOR),
      ),
    );
    onZoomChange(fitZoom);
    panRef.current = { x: 0, y: 0 };
    officeState.cameraFollowId = null;
  }, [officeState, onZoomChange, panRef, canvasWidth, canvasHeight]);

  const handleFollow = useCallback(() => {
    const agentId = officeState.selectedAgentId;
    if (agentId === null) {
      // No agent selected — follow first available character
      const first = officeState.characters.values().next();
      if (first.done) return;
      officeState.cameraFollowId = first.value.id;
    } else {
      officeState.cameraFollowId = agentId;
    }
    onZoomChange(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, CAMERA_PRESET_FOLLOW_ZOOM)));
  }, [officeState, onZoomChange]);

  const handleCloseup = useCallback(() => {
    const agentId = officeState.selectedAgentId;
    if (agentId === null) {
      const first = officeState.characters.values().next();
      if (first.done) return;
      officeState.cameraFollowId = first.value.id;
    } else {
      officeState.cameraFollowId = agentId;
    }
    onZoomChange(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, CAMERA_PRESET_CLOSEUP_ZOOM)));
  }, [officeState, onZoomChange]);

  return (
    <>
      {/* Zoom level indicator at top-center */}
      {showLevel && (
        <div
          className="absolute top-10 left-1/2 -translate-x-1/2 z-10 pixel-panel pb-4 px-16 text-lg select-none pointer-events-none"
          style={{
            opacity: fadeOut ? 0 : 1,
            transition: `opacity ${ZOOM_LEVEL_FADE_DURATION_SEC}s ease-out`,
          }}
        >
          {zoom}x
        </div>
      )}

      {/* Vertically stacked round buttons — top-left */}
      <div className="absolute top-8 left-8 z-10 flex flex-col gap-4">
        <Button
          size="icon_lg"
          onClick={() => onZoomChange(zoom + 1)}
          disabled={maxDisabled}
          className="border-border! shadow-pixel disabled:hover:bg-btn-bg disabled:cursor-default disabled:opacity-(--btn-disabled-opacity)"
          title="Zoom in (Ctrl+Scroll)"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <line
              x1="9"
              y1="3"
              x2="9"
              y2="15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="3"
              y1="9"
              x2="15"
              y2="9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </Button>
        <Button
          size="icon_lg"
          onClick={() => onZoomChange(zoom - 1)}
          disabled={minDisabled}
          className="border-border! shadow-pixel disabled:hover:bg-btn-bg disabled:cursor-default disabled:opacity-(--btn-disabled-opacity)"
          title="Zoom out (Ctrl+Scroll)"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <line
              x1="3"
              y1="9"
              x2="15"
              y2="9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </Button>

        {/* Divider */}
        <div
          style={{
            width: '100%',
            height: 1,
            background: 'var(--pixel-border)',
            opacity: 0.4,
          }}
        />

        {/* Camera presets */}
        <Button
          size="icon_lg"
          onClick={handleOverview}
          className="border-border! shadow-pixel text-xs"
          title={t('overview')}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            {/* Grid icon for overview */}
            <rect
              x="2"
              y="2"
              width="5"
              height="5"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <rect
              x="11"
              y="2"
              width="5"
              height="5"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <rect
              x="2"
              y="11"
              width="5"
              height="5"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
            <rect
              x="11"
              y="11"
              width="5"
              height="5"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </Button>
        <Button
          size="icon_lg"
          onClick={handleFollow}
          className="border-border! shadow-pixel text-xs"
          title={t('follow')}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            {/* Crosshair icon for follow */}
            <circle cx="9" cy="9" r="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <line x1="9" y1="2" x2="9" y2="5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="9" y1="13" x2="9" y2="16" stroke="currentColor" strokeWidth="1.5" />
            <line x1="2" y1="9" x2="5" y2="9" stroke="currentColor" strokeWidth="1.5" />
            <line x1="13" y1="9" x2="16" y2="9" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </Button>
        <Button
          size="icon_lg"
          onClick={handleCloseup}
          className="border-border! shadow-pixel text-xs"
          title={t('closeup')}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            {/* Magnifying glass icon for close-up */}
            <circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <line
              x1="12"
              y1="12"
              x2="16"
              y2="16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="6"
              y1="8"
              x2="10"
              y2="8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="8"
              y1="6"
              x2="8"
              y2="10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </Button>
      </div>
    </>
  );
}
