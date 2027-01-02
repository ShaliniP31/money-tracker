import { inject, Injectable } from '@angular/core';
import { BaseApiService } from './base-api-service';
import { API_ENDPOINTS } from '../constants/api-endpoints';

export interface RefTransactionType {
    id: number,
    value: string,
    defaultOption: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class RefService {
  private api = inject(BaseApiService);

  getAllTransactionTypes(){
    return this.api.get<RefTransactionType[]>(API_ENDPOINTS.REF.ALL_TRANSACTION_TYPES);
  }
}
