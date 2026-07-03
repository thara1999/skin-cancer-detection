import { Link } from 'react-router-dom';
import {
  Activity,
  BrainCircuit,
  ShieldCheck,
  Upload,
  Zap,
  LineChart,
  Eye,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    icon: BrainCircuit,
    title: 'Deep Learning Model',
    description: 'Powered by TensorFlow with state-of-the-art CNN architecture for accurate skin lesion analysis.',
  },
  {
    icon: Eye,
    title: 'Visual Explanations',
    description: 'Grad-CAM technology highlights the regions the AI focuses on, providing transparency.',
  },
  {
    icon: Zap,
    title: 'Fast Analysis',
    description: 'Get instant predictions with optimized inference pipeline for real-time results.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy First',
    description: 'Your images are processed securely and never stored permanently on our servers.',
  },
  {
    icon: LineChart,
    title: 'Confidence Scoring',
    description: 'Detailed confidence metrics help understand the model prediction certainty.',
  },
  {
    icon: Upload,
    title: 'Easy Upload',
    description: 'Simple drag-and-drop interface supporting JPG and PNG image formats.',
  },
];

const steps = [
  { step: 1, title: 'Upload Image', description: 'Select a skin lesion image to analyze' },
  { step: 2, title: 'AI Analysis', description: 'Our model processes and analyzes the image' },
  { step: 3, title: 'View Results', description: 'Get prediction with confidence and visualization' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-6">
                <Activity className="w-5 h-5" />
                <span className="text-sm font-medium">AI-Powered Demo</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Skin Cancer Detection
                <span className="block text-secondary-300">Powered by AI</span>
              </h1>
              <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto lg:mx-0">
                An advanced demonstration application using deep learning technology
                to analyze skin lesions and provide instant predictions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/detect" className="btn-primary inline-flex items-center justify-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Image
                </Link>
                <Link to="/about" className="btn-secondary bg-white/10 border-white/30 text-white hover:bg-white/20 inline-flex items-center justify-center gap-2">
                  Learn More
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-secondary-400 to-primary-400 rounded-3xl transform rotate-6 opacity-20 blur-xl"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold">95%</div>
                      <div className="text-sm text-blue-200">Accuracy</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold">&lt;5s</div>
                      <div className="text-sm text-blue-200">Analysis Time</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold">224px</div>
                      <div className="text-sm text-blue-200">Image Size</div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 text-center">
                      <div className="text-3xl font-bold">2</div>
                      <div className="text-sm text-blue-200">Classes</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">How It Works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Three simple steps to get an AI-powered analysis of your skin lesion image.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map(({ step, title, description }) => (
              <div key={step} className="card-hover p-8 text-center relative">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white text-xl font-bold mb-4 mx-auto shadow-lg">
                  {step}
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">{title}</h3>
                <p className="text-slate-600">{description}</p>
                {step < steps.length && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-slate-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Key Features</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Built with modern technologies for accurate and reliable skin cancer detection demonstration.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card-hover p-6">
                <div className="p-3 bg-primary-50 rounded-xl inline-block mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
                <p className="text-slate-600 text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Try the Demo?</h2>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto">
            Upload an image of a skin lesion and see how our AI analysis works.
            Remember, this is a demonstration only.
          </p>
          <Link
            to="/detect"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all hover:from-secondary-600 hover:to-secondary-700"
          >
            <Upload className="w-5 h-5" />
            Start Analysis
          </Link>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-amber-50 border-t border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              <strong>Important Disclaimer:</strong> This is a demonstration application only.
              It is not intended for medical diagnosis. Always consult a qualified dermatologist
              for any concerns about skin lesions or potential cancer.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
