import { Activity } from 'lucide-react';

interface LoaderProps {
  message?: string;
}

export default function Loader({ message = 'Analyzing image...' }: LoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        <div className="loader"></div>
        <Activity className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-primary-500" />
      </div>
      <p className="mt-4 text-slate-600 font-medium">{message}</p>
      <p className="text-sm text-slate-400 mt-1">
        Running AI analysis on your image...
      </p>

      <div className="mt-6 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></div>
          <span className="text-xs text-slate-500">Preprocessing image</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <span className="text-xs text-slate-500">Running model inference</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          <span className="text-xs text-slate-500">Generating visualization</span>
        </div>
      </div>
    </div>
  );
}
