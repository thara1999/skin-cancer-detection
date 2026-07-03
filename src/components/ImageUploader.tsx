import { useCallback, useState, useRef } from 'react';
import { Upload, X, FileImage, AlertCircle } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedImage: File | null;
  onClear: () => void;
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

export default function ImageUploader({ onImageSelect, selectedImage, onClear }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateFile = useCallback((file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'Please upload a JPG or PNG image.';
    }
    if (file.size > MAX_SIZE) {
      return 'File size must be less than 10MB.';
    }
    return null;
  }, []);

  const handleFile = useCallback((file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onImageSelect(file);
  }, [onImageSelect, validateFile]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const previewUrl = selectedImage ? URL.createObjectURL(selectedImage) : null;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 transition-all duration-300 ${
          isDragging
            ? 'border-primary-500 bg-primary-50'
            : error
            ? 'border-red-300 bg-red-50'
            : selectedImage
            ? 'border-secondary-400 bg-secondary-50'
            : 'border-slate-300 bg-slate-50 hover:border-primary-400 hover:bg-primary-50/50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {selectedImage ? (
          <div className="flex flex-col items-center">
            <div className="relative">
              <img
                src={previewUrl!}
                alt="Preview"
                className="max-h-64 rounded-xl shadow-lg object-contain"
              />
              <button
                onClick={onClear}
                className="absolute -top-2 -right-2 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg transition-colors"
                aria-label="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-600 flex items-center gap-2">
              <FileImage className="w-4 h-4" />
              {selectedImage.name} ({(selectedImage.size / 1024).toFixed(1)} KB)
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-8">
            <div className={`p-4 rounded-full mb-4 ${isDragging ? 'bg-primary-100' : 'bg-slate-200'}`}>
              <Upload className={`w-8 h-8 ${isDragging ? 'text-primary-600' : 'text-slate-500'}`} />
            </div>
            <p className="text-lg font-medium text-slate-700 mb-2">
              {isDragging ? 'Drop your image here' : 'Drag and drop your image here'}
            </p>
            <p className="text-sm text-slate-500 mb-4">or click to browse</p>
            <button
              onClick={() => inputRef.current?.click()}
              className="btn-primary"
            >
              Browse Files
            </button>
            <p className="text-xs text-slate-400 mt-4">
              Supports: JPG, JPEG, PNG (Max 10MB)
            </p>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={handleInputChange}
          className="hidden"
        />
      </div>

      {error && (
        <div className="flex items-center gap-2 mt-4 text-red-600 text-sm">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}
    </div>
  );
}
