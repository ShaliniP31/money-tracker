import { inject, Injectable } from '@angular/core';
import { BaseApiService } from './base-api-service';
import { API_ENDPOINTS } from '../constants/api-endpoints';
import { RefTransactionType } from './ref-service';

export interface CategoryRequest {
  name: string,
  rtt_id: number,
  description: string
}

export interface Category {
  id: number,
  name: string,
  createdDate: Date,
  description: string,
  rtt: RefTransactionType
}

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  api = inject(BaseApiService);

  saveCategory(request: CategoryRequest) {
    return this.api.post<Category>(API_ENDPOINTS.CATEGORY.SAVE_CATEGORY, request);
  }

}
