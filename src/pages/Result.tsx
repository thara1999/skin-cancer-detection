import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Download, Share2, AlertTriangle, RotateCcw } from 'lucide-react';
import PredictionCard from '../components/PredictionCard';
import ConfidenceMeter from '../components/ConfidenceMeter';
import HeatmapViewer from '../components/HeatmapViewer';

interface ResultState {
  prediction: 'Benign' | 'Malignant';
  confidence: number;
  message: string;
  heatmap: string;
  originalImage: string;
}

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as ResultState | undefined;
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
  }, []);

  if (!state) {
    return (
      <div className="min-h-screen bg-slate-50 py-20 flex items-center justify-center">
        <div className="card p-8 text-center max-w-md">
          <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">No Results Found</h2>
          <p className="text-slate-600 mb-6">
            Please upload and analyze an image first.
          </p>
          <Link to="/detect" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            Go to Detection
          </Link>
        </div>
      </div>
    );
  }

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = state.heatmap;
    link.download = 'analysis-result.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'SkinAI Analysis Result',
          text: `Analysis Result: ${state.prediction} (${state.confidence.toFixed(1)}% confidence)`,
        });
      } catch (err) {
        console.error('Share failed:', err);
      }
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 py-20 transition-opacity duration-500 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Analysis Results</h1>
          <p className="text-slate-600">
            Your image has been processed by the AI model
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Original Image */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Uploaded Image</h3>
            <div className="bg-slate-100 rounded-xl p-4 flex items-center justify-center">
              <img
                src={state.originalImage}
                alt="Uploaded lesion"
                className="max-h-64 rounded-lg shadow-md object-contain"
              />
            </div>
          </div>

          {/* Confidence Meter */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Model Confidence</h3>
            <ConfidenceMeter
              confidence={state.confidence}
              prediction={state.prediction}
            />
          </div>
        </div>

        {/* Prediction Card */}
        <div className="mb-8">
          <PredictionCard
            prediction={state.prediction}
            confidence={state.confidence}
            message={state.message}
          />
        </div>

        {/* Heatmap Viewer */}
        <div className="mb-8">
          <HeatmapViewer
            heatmapImage={state.heatmap}
            originalImage={state.originalImage}
          />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Link
            to="/detect"
            className="btn-primary inline-flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Analyze Another
          </Link>
          <button
            onClick={handleDownload}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download Heatmap
          </button>
          {navigator.share && (
            <button
              onClick={handleShare}
              className="btn-secondary inline-flex items-center gap-2"
            >
              <Share2 className="w-5 h-5" />
              Share Result
            </button>
          )}
        </div>

        {/* Important Disclaimer */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-amber-600 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">
                Important Medical Disclaimer
              </h3>
              <p className="text-slate-600 leading-relaxed">
                This prediction is generated by an <strong>AI demonstration model</strong> and
                should <strong>not be considered a medical diagnosis</strong>. The results shown
                here are for demonstration purposes only. Please consult a qualified dermatologist
                for any concerns about skin lesions or potential cancer.
              </p>
              <p className="mt-4 text-sm text-slate-500">
                Early detection by medical professionals saves lives. If you notice any new,
                changing, or unusual skin lesions, please seek professional medical attention.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
