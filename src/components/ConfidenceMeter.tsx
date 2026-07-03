import { useEffect, useState } from 'react';

interface ConfidenceMeterProps {
  confidence: number;
  prediction: 'Benign' | 'Malignant';
}

export default function ConfidenceMeter({ confidence, prediction }: ConfidenceMeterProps) {
  const [animatedConfidence, setAnimatedConfidence] = useState(0);
  const isBenign = prediction === 'Benign';

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedConfidence(confidence);
    }, 100);
    return () => clearTimeout(timer);
  }, [confidence]);

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedConfidence / 100) * circumference;

  const getColor = () => {
    if (animatedConfidence >= 90) return isBenign ? '#10b981' : '#ef4444';
    if (animatedConfidence >= 70) return isBenign ? '#14b8a6' : '#f97316';
    return '#eab308';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-48">
        <svg className="w-full h-full" viewBox="0 0 160 160">
          <circle
            className="circular-progress-circle circular-progress-bg"
            cx="80"
            cy="80"
            r={radius}
            strokeWidth="12"
          />
          <circle
            className="circular-progress-circle circular-progress-value"
            cx="80"
            cy="80"
            r={radius}
            strokeWidth="12"
            stroke={getColor()}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-slate-800">
            {animatedConfidence.toFixed(1)}%
          </span>
          <span className="text-sm text-slate-500 mt-1">Confidence</span>
        </div>
      </div>

      <div className="w-full max-w-xs mt-6">
        <div className="flex justify-between text-sm text-slate-600 mb-2">
          <span>Low</span>
          <span>High</span>
        </div>
        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${animatedConfidence}%`,
              background: `linear-gradient(90deg, ${isBenign ? '#10b981' : '#ef4444'} 0%, ${
                isBenign ? '#14b8a6' : '#f97316'
              } 100%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
