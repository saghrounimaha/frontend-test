// Hello World - Tableau de bord principal professionnel pour le test candidat
import React from 'react';
import { useCandidateTestData } from '../hooks/useCandidateTestData';
import { transformApiDataToChartData } from '../utils/dataTransform';
import BarChart from './BarChart';
import StatisticsCards from './StatisticsCards';
import DataFilters from './DataFilters';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import DataFallback from './DataFallback';

const CandidateTestDashboard: React.FC = () => {
  const {
    data,
    statistics,
    loading,
    error,
    filters,
    forceRefresh,
    updateFilters,
    filteredData,
    filteredStatistics,
  } = useCandidateTestData();

  const handleFilterChange = (newFilters: Partial<{ year: string; month: string }>) => {
    updateFilters(newFilters);
  };

  const chartData = filteredData ? transformApiDataToChartData(filteredData) : {
    labels: [],
    datasets: [{
      label: 'Values by date',
      data: [],
      backgroundColor: 'rgba(74, 111, 192, 0.7)',
      borderColor: 'rgba(74, 111, 192, 1)',
      borderWidth: 1,
    }]
  };

  const chartTitle = filteredStatistics 
    ? `Filtered data - ${filteredStatistics.totalDataPoints} points`
    : 'Candidate Test Data - Bar Chart';

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'white',
      padding: '40px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '1600px',
        margin: '0 auto'
      }}>
        {/* Main Content */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          overflow: 'hidden'
        }}>
          <div style={{ padding: '40px' }}>
            {/* Filters */}
            <DataFilters 
              statistics={statistics}
              filters={filters}
              onFilterChange={handleFilterChange}
              onRefresh={forceRefresh}
              loading={loading}
            />

            {/* Loading State */}
            {loading && !data && (
                <LoadingSpinner message="Fetching data from API..." />
            )}

            {/* Error State */}
            {error && !data && (
              <ErrorMessage 
                error={error} 
                onRetry={forceRefresh}
                title="API connection error"
              />
            )}

            {/* Content - Toujours afficher quelque chose */}
            {data && !loading ? (
              <>
                {/* Statistics Cards */}
                <StatisticsCards 
                  statistics={filteredStatistics || statistics}
                  loading={false}
                />

                {/* Chart */}
                <BarChart 
                  data={chartData} 
                  isLoading={false} 
                  error={null}
                  onRetry={forceRefresh}
                  title={chartTitle}
                />
              </>
            ) : (
              /* Fallback avec données de démonstration - affiché immédiatement */
              <DataFallback 
                onLoadRealData={forceRefresh}
                loading={loading}
              />
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default CandidateTestDashboard;
