"use client";

import { useRef } from "react";
import { coverLayout } from "@/lib/print-quality";
import type { Pan, TextLayer, UploadedImage } from "./types";

type Props = {
  image: UploadedImage;
  frameW: number; // inches
  frameH: number; // inches
  zoom: number;
  pan: Pan;
  texts: TextLayer[];
  /** When true the photo can be dragged and texts can be moved/selected. */
  interactive?: boolean;
  selectedTextId?: string | null;
  onPanChange?: (pan: Pan) => void;
  onTextMove?: (id: string, x: number, y: number) => void;
  onSelectText?: (id: string | null) => void;
};

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

/**
 * The printed area: the photo (cover-fitted, zoomed and panned) plus text.
 * Sizes are in % and container units, so it renders the same at any size.
 */
export function Artwork({
  image,
  frameW,
  frameH,
  zoom,
  pan,
  texts,
  interactive = false,
  selectedTextId,
  onPanChange,
  onTextMove,
  onSelectText,
}: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const drag = useRef<
    | { kind: "pan"; startX: number; startY: number; pan: Pan }
    | { kind: "text"; id: string; startX: number; startY: number; x: number; y: number }
    | null
  >(null);

  const layout = coverLayout(image.width / image.height, frameW / frameH, zoom);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (!interactive) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { kind: "pan", startX: e.clientX, startY: e.clientY, pan };
    onSelectText?.(null);
  }

  function onTextPointerDown(e: React.PointerEvent<HTMLDivElement>, layer: TextLayer) {
    if (!interactive) return;
    e.stopPropagation();
    frameRef.current?.setPointerCapture(e.pointerId);
    drag.current = {
      kind: "text",
      id: layer.id,
      startX: e.clientX,
      startY: e.clientY,
      x: layer.x,
      y: layer.y,
    };
    onSelectText?.(layer.id);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!d || !rect) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    if (d.kind === "pan") {
      const overflowX = rect.width * (layout.w / 100 - 1);
      const overflowY = rect.height * (layout.h / 100 - 1);
      onPanChange?.({
        x: overflowX > 0 ? clamp(d.pan.x - dx / overflowX) : 0.5,
        y: overflowY > 0 ? clamp(d.pan.y - dy / overflowY) : 0.5,
      });
    } else {
      onTextMove?.(d.id, clamp(d.x + dx / rect.width), clamp(d.y + dy / rect.height));
    }
  }

  function onPointerUp() {
    drag.current = null;
  }

  return (
    <div
      ref={frameRef}
      className={`relative size-full touch-none select-none overflow-hidden bg-white ${
        interactive ? "cursor-grab active:cursor-grabbing" : ""
      }`}
      style={{ containerType: "size" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- local preview of the customer's own file */}
      <img
        src={image.url}
        alt="Your uploaded photo"
        draggable={false}
        className="pointer-events-none absolute max-w-none"
        style={{
          width: `${layout.w}%`,
          height: `${layout.h}%`,
          left: `${(100 - layout.w) * pan.x}%`,
          top: `${(100 - layout.h) * pan.y}%`,
        }}
      />

      {texts.map((layer) => (
        <div
          key={layer.id}
          onPointerDown={(e) => onTextPointerDown(e, layer)}
          className={`absolute whitespace-nowrap leading-tight ${
            interactive ? "cursor-move" : ""
          } ${
            interactive && selectedTextId === layer.id
              ? "outline-2 outline-offset-4 outline-dashed outline-white"
              : ""
          }`}
          style={{
            left: `${layer.x * 100}%`,
            top: `${layer.y * 100}%`,
            transform: "translate(-50%, -50%)",
            fontFamily: layer.font,
            fontSize: `${layer.size * 100}cqh`,
            fontWeight: layer.bold ? 700 : 400,
            color: layer.color,
            textShadow: layer.shadow ? "0 2px 8px rgba(0,0,0,.55)" : "none",
          }}
        >
          {layer.text || " "}
        </div>
      ))}
    </div>
  );
}
