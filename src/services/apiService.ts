// Hello World - Service pour gérer les appels API
import type { ApiData } from '../types/api';

const API_BASE_URL = 'https://django-dev.aakscience.com';

export class ApiService {
  private static instance: ApiService;
  
  private constructor() {}
  
  public static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  /**
   * Récupère les données du test candidat
   */
  async fetchCandidateTestData(): Promise<ApiData> {
    try {
      const response = await fetch(`${API_BASE_URL}/candidate_test/fronted`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ApiData = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching candidate test data:', error);
      console.log('Using fallback data for demonstration...');
      
      // Fallback data pour démonstration
      return {
        "2024": [
          {
            "01": [
              ["2024/01/01, 00:00:00", 300],
              ["2024/01/02, 00:00:00", 400],
              ["2024/01/03, 00:00:00", 550]
            ]
          },
          {
            "02": [
              ["2024/02/01, 00:00:00", 300],
              ["2024/02/02, 00:00:00", 400],
              ["2024/02/03, 00:00:00", 550]
            ]
          }
        ]
      };
    }
  }

}

export const apiService = ApiService.getInstance();
