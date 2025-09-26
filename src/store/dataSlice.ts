// Hello World - Slice Redux simple pour les données
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { ApiData } from '../types/api';

interface DataState {
  data: ApiData | null;
  loading: boolean;
  error: string | null;
  filters: {
    year: string;
    month: string;
  };
}


const initialState: DataState = {
  data: null, // Toujours commencer sans données pour forcer le chargement
  loading: false,
  error: null,
  filters: {
    year: '2024',
    month: 'all'
  }
};

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    fetchDataRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDataSuccess: (state, action: PayloadAction<ApiData>) => {
      state.loading = false;
      state.data = action.payload;
      // Sauvegarder dans le cache
      try {
        localStorage.setItem('candidate-test-data', JSON.stringify(action.payload));
        console.log('Data saved to cache');
      } catch (error) {
        console.error('Error saving to cache:', error);
      }
    },
    fetchDataFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<{ year: string; month: string }>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearCache: (state) => {
      state.data = null;
      try {
        localStorage.removeItem('candidate-test-data');
        console.log('Cache cleared');
      } catch (error) {
        console.error('Error clearing cache:', error);
      }
    }
  }
});

export const { fetchDataRequest, fetchDataSuccess, fetchDataFailure, setFilters, clearCache } = dataSlice.actions;
export default dataSlice.reducer;
