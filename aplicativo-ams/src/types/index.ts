export interface ModalityLevel {
  modality: 'Highline' | 'Longline' | 'Trickline' | 'Waterline';
  level: 'Iniciante' | 'Intermediário' | 'Avançado' | 'Profissional' | '';
}

export interface Profile {
  id: string;
  user_id: string;
  full_name: string;
  registration_number: string;
  birth_date: string;
  photo_url: string | null;
  modalities: ModalityLevel[];
  is_instructor: boolean;
  created_at: string;
  updated_at: string;
}

export interface Championship {
  id: string;
  user_id: string;
  event_name: string;
  event_date: string;
  category: string;
  placement: number;
  created_at: string;
}

export interface AuthUser {
  id: string;
  email: string;
}
