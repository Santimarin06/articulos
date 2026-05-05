import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Article } from '../models/article.model';

export interface CreateArticlePayload {
  titulo: string;
  descripcion?: string;
  precio: number;
  categoria: string;
  imagen?: File | null;
}

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private readonly apiUrl = 'http://localhost:3000/articles';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<ApiResponse<Article[]>> {
    return this.http.get<ApiResponse<Article[]>>(this.apiUrl);
  }

  getById(id: string): Observable<ApiResponse<Article>> {
    return this.http.get<ApiResponse<Article>>(`${this.apiUrl}/${id}`);
  }

  create(payload: CreateArticlePayload): Observable<ApiResponse<Article>> {
    const formData = new FormData();
    formData.append('titulo', payload.titulo);
    formData.append('descripcion', payload.descripcion ?? '');
    formData.append('precio', String(payload.precio));
    formData.append('categoria', payload.categoria);

    if (payload.imagen) {
      formData.append('imagen', payload.imagen);
    }

    return this.http.post<ApiResponse<Article>>(this.apiUrl, formData);
  }

  update(id: string, payload: { precio?: number; descripcion?: string }): Observable<ApiResponse<Article>> {
    return this.http.put<ApiResponse<Article>>(`${this.apiUrl}/${id}`, payload);
  }

  delete(id: string): Observable<{ message?: string; success?: boolean; error?: string }> {
    return this.http.delete<{ message?: string; success?: boolean; error?: string }>(`${this.apiUrl}/${id}`);
  }
}
