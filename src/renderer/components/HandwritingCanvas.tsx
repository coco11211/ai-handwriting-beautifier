import React, { useRef, useEffect, useState } from 'react';
import { Stack, Slider, Toggle, ColorPicker, IColor } from '@fluentui/react';
import '../styles/HandwritingCanvas.css';

interface HandwritingCanvasProps {
  onChange: (dataUrl: string) => void;
  externalImage?: string | null;
}

export const HandwritingCanvas: React.FC<HandwritingCanvasProps> = ({ onChange, externalImage }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(3);
  const [brushColor, setBrushColor] = useState('#000000');
  const [isPenMode, setIsPenMode] = useState(true);
  const [lastPoint, setLastPoint] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Initialize with white background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Load external image if provided
    if (externalImage) {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(
          canvas.width / img.width,
          canvas.height / img.height
        );
        const x = (canvas.width - img.width * scale) / 2;
        const y = (canvas.height - img.height * scale) / 2;

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
        notifyChange();
      };
      img.src = externalImage;
    }
  }, [externalImage]);

  const notifyChange = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      onChange(canvas.toDataURL('image/png'));
    }
  };

  const getCanvasPoint = (e: React.MouseEvent | React.TouchEvent): { x: number; y: number } => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const point = getCanvasPoint(e);
    setLastPoint(point);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !lastPoint) return;

    const point = getCanvasPoint(e);

    ctx.strokeStyle = isPenMode ? brushColor : '#FFFFFF';
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    setLastPoint(point);
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      setLastPoint(null);
      notifyChange();
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !canvas) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    notifyChange();
  };

  const handleColorChange = (ev: any, color: IColor) => {
    setBrushColor(color.str);
  };

  return (
    <Stack className="handwriting-canvas-container">
      <div className="canvas-wrapper">
        <canvas
          ref={canvasRef}
          className="drawing-canvas"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>

      <Stack horizontal tokens={{ childrenGap: 20 }} className="canvas-controls">
        <Stack.Item grow>
          <Slider
            label="Brush Size"
            min={1}
            max={20}
            value={brushSize}
            onChange={(value) => setBrushSize(value)}
            showValue
          />
        </Stack.Item>

        <Stack.Item>
          <Toggle
            label="Mode"
            onText="Pen"
            offText="Eraser"
            checked={isPenMode}
            onChange={(e, checked) => setIsPenMode(!!checked)}
          />
        </Stack.Item>

        {isPenMode && (
          <Stack.Item>
            <div className="color-picker-container">
              <label>Color</label>
              <ColorPicker
                color={brushColor}
                onChange={handleColorChange}
                alphaType="none"
                showPreview
              />
            </div>
          </Stack.Item>
        )}
      </Stack>
    </Stack>
  );
};
