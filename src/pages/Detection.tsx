import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scan, AlertCircle, RefreshCw } from 'lucide-react';
import ImageUploader from '../components/ImageUploader';
import Loader from '../components/Loader';
import { predictImage } from '../services/api';

export default function Detection() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleImageSelect = useCallback((file: File) => {
    setSelectedImage(file);
    setError(null);
  }, []);

  const handleClear = useCallback(() => {
    setSelectedImage(null);
    setError(null);
  }, []);

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await predictImage(selectedImage);
      navigate('/result', {
        state: {
          prediction: result.prediction,
          confidence: result.confidence,
          message: result.message,
          heatmap: result.heatmap,
          originalImage: URL.createObjectURL(selectedImage),
        },
      });
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || 'Analysis failed. Please try again.');
      } else {
        setError('Unable to connect to the analysis service. Please ensure the backend is running.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 py-20 flex items-center justify-center">
        <div className="card p-8 max-w-lg w-full mx-4">
          <Loader />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 rounded-full mb-4">
            <Scan className="w-5 h-5 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">AI Analysis</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-3">
            Skin Lesion Detection
          </h1>
          <p className="text-slate-600 max-w-xl mx-auto">
            Upload an image of a skin lesion for AI-powered analysis.
            The model will analyze the image and provide a prediction with visualization.
          </p>
        </div>

        {/* Upload Section */}
        <div className="card p-8 mb-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4 text-center">
            Upload Skin Lesion Image
          </h2>
          <ImageUploader
            onImageSelect={handleImageSelect}
            selectedImage={selectedImage}
            onClear={handleClear}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl mb-6">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <div>
              <p className="font-medium text-red-800">Analysis Failed</p>
              <p className="text-sm text-red-600">{error}</p>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={handleAnalyze}
            disabled={!selectedImage}
            className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
              selectedImage
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg hover:shadow-xl hover:from-primary-600 hover:to-primary-700'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <Scan className="w-6 h-6" />
            Analyze Image
          </button>
          <p className="text-sm text-slate-500 mt-4">
            {selectedImage
              ? 'Click to start AI analysis'
              : 'Please upload an image to proceed'}
          </p>
        </div>

        {/* Info Card */}
        <div className="mt-8 bg-gradient-to-br from-slate-100 to-slate-50 rounded-xl p-6">
          <h3 className="font-semibold text-slate-700 mb-3">Before You Begin</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Use clear, well-lit images of the skin lesion
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Ensure the lesion is centered and visible in the frame
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Supported formats: JPG, JPEG, PNG
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              Maximum file size: 10MB
            </li>
          </ul>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500 italic">
            This is a demonstration tool. Results are not medical diagnoses.
            Always consult a dermatologist.
          </p>
        </div>
      </div>
    </div>
  );
}
