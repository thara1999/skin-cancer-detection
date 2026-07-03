import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/';

export interface PredictionResponse {
  prediction: 'Benign' | 'Malignant';
  confidence: number;
  message: string;
  heatmap: string;
}

export interface ApiStatus {
  status: string;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

export async function checkApiStatus(): Promise<ApiStatus> {
  const response = await axios.get<ApiStatus>(`${API_BASE_URL}/`);
  return response.data;
}

export async function predictImage(image: File): Promise<PredictionResponse> {
  const formData = new FormData();
  formData.append('file', image);

  const response = await api.post<PredictionResponse>('/predict', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
}

export default api;
