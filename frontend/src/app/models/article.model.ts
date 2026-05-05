export interface Article {
  _id: string;
  titulo: string;
  descripcion?: string;
  precio: number;
  categoria: 'tecnologia' | 'ropa' | 'otros' | 'tecnología';
  imagen?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success?: boolean;
  data: T;
  error?: string;
  message?: string;
}
