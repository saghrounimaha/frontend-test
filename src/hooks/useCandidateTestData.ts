// Hello World - Hook personnalisé pour gérer les données du test candidat avec Redux
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDataRequest, fetchDataSuccess, fetchDataFailure, setFilters, clearCache } from '../store/dataSlice';
import { apiService } from '../services/apiService';
import { statisticsService, type Statistics } from '../services/statisticsService';
import type { RootState } from '../store/store';

export interface UseCandidateTestDataReturn {
  data: any;
  statistics: Statistics | null;
  loading: boolean;
  error: string | null;
  filters: { year: string; month: string };
  refetch: () => Promise<void>;
  forceRefresh: () => Promise<void>;
  updateFilters: (filters: Partial<{ year: string; month: string }>) => void;
  filteredData: any;
  filteredStatistics: Statistics | null;
}

export const useCandidateTestData = (): UseCandidateTestDataReturn => {
  const dispatch = useDispatch();
  const { data, loading, error, filters } = useSelector((state: RootState) => state.data);

  const fetchData = useCallback(async () => {
    dispatch(fetchDataRequest());
    
    try {
      const apiData = await apiService.fetchCandidateTestData();
      dispatch(fetchDataSuccess(apiData));
      console.log('Data fetched successfully:', apiData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur inconnue est survenue';
      dispatch(fetchDataFailure(errorMessage));
      console.error('Error in useCandidateTestData:', err);
    }
  }, [dispatch]);

  const forceRefresh = useCallback(async () => {
    dispatch(clearCache());
    dispatch(fetchDataRequest());
    
    try {
      const apiData = await apiService.fetchCandidateTestData();
      dispatch(fetchDataSuccess(apiData));
      console.log('Data force refreshed:', apiData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur inconnue est survenue';
      dispatch(fetchDataFailure(errorMessage));
      console.error('Error in forceRefresh:', err);
    }
  }, [dispatch]);

  const updateFilters = useCallback((newFilters: Partial<{ year: string; month: string }>) => {
    dispatch(setFilters(newFilters));
  }, [dispatch]);

  // Calculer les statistiques et données filtrées
  const statistics = data ? statisticsService.calculateStatistics(data) : null;
  const filteredData = data ? statisticsService.filterDataByDate(data, filters.year, filters.month === 'all' ? undefined : filters.month) : null;
  const filteredStatistics = filteredData ? statisticsService.calculateStatistics(filteredData) : null;

  return {
    data,
    statistics,
    loading,
    error,
    filters,
    refetch: fetchData,
    forceRefresh,
    updateFilters,
    filteredData,
    filteredStatistics,
  };
};
