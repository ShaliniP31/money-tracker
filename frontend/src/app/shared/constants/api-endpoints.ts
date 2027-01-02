import { environment } from "../../environments/environment";

const BASE_URL = environment.apiUrl;

export const API_ENDPOINTS = {
    REF : {
        ALL_TRANSACTION_TYPES: `${BASE_URL}/ref/transactionTypes`
    },

    CATEGORY: {
        SAVE_CATEGORY: `${BASE_URL}/category`
    }
} as const;