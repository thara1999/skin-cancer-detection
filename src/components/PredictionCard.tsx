import { AlertTriangle, CheckCircle, Info, XCircle } from 'lucide-react';

interface PredictionCardProps {
  prediction: 'Benign' | 'Malignant';
  confidence: number;
  message: string;
}

export default function PredictionCard({ prediction, confidence, message }: PredictionCardProps) {
  const isBenign = prediction === 'Benign';

  return (
    <div
      className={`rounded-2xl p-6 ${
        isBenign
          ? 'bg-gradient-to-br from-green-50 to-secondary-50 border border-green-200'
          : 'bg-gradient-to-br from-red-50 to-orange-50 border border-red-200'
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`p-3 rounded-xl ${
            isBenign ? 'bg-green-100' : 'bg-red-100'
          }`}
        >
          {isBenign ? (
            <CheckCircle className="w-8 h-8 text-green-600" />
          ) : (
            <AlertTriangle className="w-8 h-8 text-red-600" />
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`text-2xl font-bold ${
                isBenign ? 'text-green-700' : 'text-red-700'
              }`}
            >
              {prediction}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                isBenign
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {confidence.toFixed(1)}% Confidence
            </span>
          </div>

          <p className="text-slate-600">{message}</p>
        </div>
      </div>

      <div
        className={`mt-4 p-4 rounded-xl ${
          isBenign ? 'bg-green-100/50' : 'bg-red-100/50'
        }`}
      >
        <div className="flex items-start gap-2">
          <Info className={`w-5 h-5 mt-0.5 ${isBenign ? 'text-green-600' : 'text-red-600'}`} />
          <p className="text-sm text-slate-600">
            {isBenign
              ? 'The AI model has analyzed the image and found characteristics consistent with benign skin lesions. Regular monitoring is still recommended.'
              : 'The AI model has detected features that may indicate concerning skin changes. We strongly recommend consulting a dermatologist for further evaluation.'}
          </p>
        </div>
      </div>
    </div>
  );
}
