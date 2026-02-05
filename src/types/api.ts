export interface CharacteristicResponse {
  value: number;
  name: string;
  description: string;
  risk_level: string;
}

export interface PredictionResult {
  success: boolean;
  has_nodule: boolean;
  confidence: number;
  nodule_probability: number;
  no_nodule_probability: number;
  characteristics: Record<string, CharacteristicResponse>;
  message: string;
  analysis_id: string;
}

export interface HealthStatus {
  status: string;
  model_loaded: boolean;
  device: string;
  version: string;
}

export interface ApiError {
  success: false;
  message: string;
  detail?: string;
}