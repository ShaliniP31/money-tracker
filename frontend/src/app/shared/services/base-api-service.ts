import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BaseApiService {
  private http = inject(HttpClient);

  get<T>(url: string, query?: Record<string, any>) {
    return this.http.get<T>(url, { params: query });
  }

  post<T>(url: string, body: unknown, query?: Record<string, any>) {
    return this.http.post<T>(url, body, { params: query });
  }

  put<T>(url: string, body: unknown, query?: Record<string, any>) {
    return this.http.put<T>(url, body, { params: query });
  }

  patch<T>(url: string, body: unknown, query?: Record<string, any>) {
    return this.http.patch<T>(url, body, { params: query });
  }

  delete<T>(url: string, query?: Record<string, any>) {
    return this.http.delete<T>(url, { params: query });
  }
}