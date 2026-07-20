"use client";

import { useEffect, useRef, useState } from "react";

const TEMPLATES = [
  { id: "hero-avatar", src: "/images/hero-avatar.jpg", label: "Classic" },
  { id: "going-low-shutter", src: "/images/going-low-shutter.jpg", label: "Going Low" },
  { id: "stored-energy-beam", src: "/images/stored-energy-beam.jpg", label: "Stored Energy" },
  { id: "the-resolve-katana", src: "/images/the-resolve-katana.jpg", label: "The Resolve" },
  { id: "meme-sketch", src: "/images/meme-sketch.jpg", label: "Sketch" },
];

const MAX_DIM = 900;

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCaptionLines(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  centerY: number,
  canvasWidth: number,
  fontSize: number,
  lineHeight: number,
  fromTop: boolean
) {
  ctx.font = `700 ${fontSize}px Impact, "Arial Black", sans-serif`;
  ctx.textAlign = "center";
  ctx.lineWidth = fontSize * 0.08;
  ctx.strokeStyle = "black";
  ctx.fillStyle = "white";

  lines.forEach((line, i) => {
    const y = fromTop
      ? centerY + i * lineHeight
      : centerY - (lines.length - 1 - i) * lineHeight;
    ctx.strokeText(line.toUpperCase(), canvasWidth / 2, y);
    ctx.fillText(line.toUpperCase(), canvasWidth / 2, y);
  });
}

export default function MemeMaker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [templateId, setTemplateId] = useState(TEMPLATES[0].id);
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [ready, setReady] = useState(false);

  const template = TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[0];

  // Load the selected template image
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(false);
    const img = new window.Image();
    img.src = template.src;
    img.onload = () => {
      imgRef.current = img;
      setReady(true);
    };
  }, [template.src]);

  // Redraw whenever the image is ready or text changes
  useEffect(() => {
    if (!ready || !imgRef.current || !canvasRef.current) return;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const scale = Math.min(MAX_DIM / img.width, MAX_DIM / img.height, 1);
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);
    canvas.width = w;
    canvas.height = h;

    ctx.drawImage(img, 0, 0, w, h);

    const fontSize = Math.max(20, Math.round(w * 0.075));
    const lineHeight = fontSize * 1.05;
    const padding = fontSize * 0.9;

    ctx.font = `700 ${fontSize}px Impact, "Arial Black", sans-serif`;

    if (topText.trim()) {
      const lines = wrapText(ctx, topText.trim(), w - padding * 2);
      drawCaptionLines(ctx, lines, padding + fontSize * 0.6, w, fontSize, lineHeight, true);
    }
    if (bottomText.trim()) {
      const lines = wrapText(ctx, bottomText.trim(), w - padding * 2);
      drawCaptionLines(
        ctx,
        lines,
        h - padding + fontSize * 0.2,
        w,
        fontSize,
        lineHeight,
        false
      );
    }
  }, [ready, topText, bottomText]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `floor-meme-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap gap-2">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => setTemplateId(t.id)}
            className={`rounded-sm border px-3 py-1.5 font-data text-[10px] uppercase tracking-[0.1em] transition-colors ${
              t.id === templateId
                ? "border-floor-bright text-floor-bright"
                : "border-bone/15 text-dust hover:border-bone/30"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          value={topText}
          onChange={(e) => setTopText(e.target.value.slice(0, 80))}
          placeholder="Top text"
          className="rounded-sm border border-bone/15 bg-void-deep/60 px-3 py-2 text-sm text-bone placeholder:text-dust/50 focus:border-floor-bright/50 focus:outline-none"
        />
        <input
          type="text"
          value={bottomText}
          onChange={(e) => setBottomText(e.target.value.slice(0, 80))}
          placeholder="Bottom text"
          className="rounded-sm border border-bone/15 bg-void-deep/60 px-3 py-2 text-sm text-bone placeholder:text-dust/50 focus:border-floor-bright/50 focus:outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-sm border border-bone/10 bg-void-deep/40">
        <canvas ref={canvasRef} className="h-auto w-full" />
      </div>

      <button
        onClick={handleDownload}
        disabled={!ready}
        className="self-center rounded-sm border border-floor-bright/50 bg-floor-bright/10 px-6 py-2.5 font-data text-xs uppercase tracking-[0.15em] text-floor-bright transition-colors hover:bg-floor-bright/20 disabled:opacity-40"
      >
        Download
      </button>
    </div>
  );
}
