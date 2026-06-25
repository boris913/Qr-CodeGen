"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import QRCode from "qrcode";
import { Download, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { QrStyle } from "./QrCustomizer";
import type { QrType } from "./TypeSelector";
import { cn } from "@/lib/utils";

interface QrPreviewProps {
  data: string;
  type: QrType;
  style: QrStyle;
}

export default function QrPreview({ data, type, style }: QrPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const drawRoundedRect = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();
    },
    []
  );

  useEffect(() => {
    if (!data || !canvasRef.current) return;

    const generateQR = async () => {
      setIsGenerating(true);
      try {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext("2d")!;
        const size = 600;

        // Setup main canvas
        canvas.width = size;
        canvas.height = size;

        // Fill background
        ctx.fillStyle = style.backgroundColor;
        ctx.fillRect(0, 0, size, size);

        // Generate base QR code on temp canvas
        const qrCanvas = document.createElement("canvas");
        await QRCode.toCanvas(qrCanvas, data, {
          width: size,
          margin: 2,
          color: {
            dark: style.foregroundColor,
            light: style.backgroundColor,
          },
          errorCorrectionLevel: style.logo ? "H" : "M",
        });

        // If using custom styles, process pixel by pixel
        if (style.dotStyle !== "square") {
          const tempCanvas = document.createElement("canvas");
          tempCanvas.width = size;
          tempCanvas.height = size;
          const tempCtx = tempCanvas.getContext("2d")!;
          tempCtx.drawImage(qrCanvas, 0, 0, size, size);

          const imageData = tempCtx.getImageData(0, 0, size, size);
          const pixels = imageData.data;

          // Clear and refill background
          ctx.fillStyle = style.backgroundColor;
          ctx.fillRect(0, 0, size, size);

          const moduleSize = 4; // Process every 4 pixels for performance

          for (let y = 0; y < size; y += moduleSize) {
            for (let x = 0; x < size; x += moduleSize) {
              const i = (y * size + x) * 4;
              const isDark = pixels[i] < 128;

              if (isDark) {
                ctx.fillStyle = style.foregroundColor;
                const dotSize = moduleSize - 0.5;

                if (style.dotStyle === "dots") {
                  ctx.beginPath();
                  ctx.arc(
                    x + moduleSize / 2,
                    y + moduleSize / 2,
                    dotSize / 2,
                    0,
                    Math.PI * 2
                  );
                  ctx.fill();
                } else if (style.dotStyle === "rounded") {
                  drawRoundedRect(
                    ctx,
                    x,
                    y,
                    dotSize,
                    dotSize,
                    moduleSize / 4
                  );
                } else {
                  ctx.fillRect(x, y, dotSize, dotSize);
                }
              }
            }
          }
        } else {
          // Standard square style - just draw the QR code
          ctx.drawImage(qrCanvas, 0, 0, size, size);
        }

        // Add logo if present
        if (style.logo) {
          const logoImg = new Image();
          logoImg.crossOrigin = "anonymous";
          await new Promise<void>((resolve, reject) => {
            logoImg.onload = () => resolve();
            logoImg.onerror = () => reject();
            logoImg.src = style.logo!;
          });

          const logoSize = size * 0.22;
          const logoX = (size - logoSize) / 2;
          const logoY = (size - logoSize) / 2;

          // White background circle for logo
          ctx.fillStyle = style.backgroundColor;
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, logoSize / 2 + 10, 0, Math.PI * 2);
          ctx.fill();

          // Draw logo with circular clip
          ctx.save();
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, logoSize / 2, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
          ctx.restore();
        }
      } catch (error) {
        console.error("QR generation error:", error);
      } finally {
        setIsGenerating(false);
      }
    };

    generateQR();
  }, [data, style, drawRoundedRect]);

  const downloadQR = (format: "png" | "jpeg") => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `qr-code-${type}.${format}`;
    link.href = canvas.toDataURL(`image/${format}`, 1.0);
    link.click();
  };

  const copyToClipboard = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-xl transition-all",
            isGenerating && "opacity-70"
          )}
        >
          <canvas
            ref={canvasRef}
            className="h-64 w-64 sm:h-80 sm:w-80"
            style={{ imageRendering: "crisp-edges" }}
          />
          {isGenerating && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
            </div>
          )}
        </div>

        {/* Type badge */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold text-white shadow-lg">
            {type.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex w-full flex-col gap-3 pt-4">
        <div className="grid grid-cols-3 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadQR("png")}
            className="text-xs"
          >
            <Download className="mr-1 h-3.5 w-3.5" />
            PNG
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => downloadQR("jpeg")}
            className="text-xs"
          >
            <Download className="mr-1 h-3.5 w-3.5" />
            JPG
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={copyToClipboard}
            className="text-xs"
          >
            {copied ? (
              <Check className="mr-1 h-3.5 w-3.5 text-green-600" />
            ) : (
              <Copy className="mr-1 h-3.5 w-3.5" />
            )}
            {copied ? "Copié!" : "Copier"}
          </Button>
        </div>
      </div>
    </div>
  );
}
