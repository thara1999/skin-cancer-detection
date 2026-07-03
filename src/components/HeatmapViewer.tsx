import { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Maximize2 } from 'lucide-react';

interface HeatmapViewerProps {
  heatmapImage: string;
  originalImage?: string;
}

export default function HeatmapViewer({ heatmapImage, originalImage }: HeatmapViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [showOriginal, setShowOriginal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.25, 0.5));
  const handleReset = () => setZoom(1);

  const currentImage = showOriginal && originalImage ? originalImage : heatmapImage;

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-800">Grad-CAM Visualization</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={handleZoomOut}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <span className="text-sm text-slate-500 min-w-[3rem] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
          <button
            onClick={handleReset}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Reset zoom"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div
        className="relative bg-slate-900 rounded-xl overflow-hidden"
        style={{ minHeight: '300px' }}
      >
        <div
          className="flex items-center justify-center p-4 overflow-auto"
          style={{ minHeight: '300px' }}
        >
          <img
            src={currentImage}
            alt={showOriginal ? 'Original image' : 'Grad-CAM heatmap'}
            className="max-w-full transition-transform duration-300 rounded-lg shadow-lg"
            style={{ transform: `scale(${zoom})` }}
          />
        </div>

        <button
          onClick={() => setIsFullscreen(true)}
          className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/70 text-white rounded-lg transition-colors"
          aria-label="View fullscreen"
        >
          <Maximize2 className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center justify-center gap-4 mt-4">
        <button
          onClick={() => setShowOriginal(true)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            showOriginal
              ? 'bg-primary-500 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Original
        </button>
        <button
          onClick={() => setShowOriginal(false)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            !showOriginal
              ? 'bg-primary-500 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Heatmap
        </button>
      </div>

      <p className="text-sm text-slate-500 mt-4 text-center">
        Grad-CAM highlights the regions the AI model focused on for its prediction.
        Warmer colors indicate higher importance.
      </p>

      {isFullscreen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-8"
          onClick={() => setIsFullscreen(false)}
        >
          <img
            src={currentImage}
            alt={showOriginal ? 'Original image' : 'Grad-CAM heatmap'}
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>
      )}
    </div>
  );
}
