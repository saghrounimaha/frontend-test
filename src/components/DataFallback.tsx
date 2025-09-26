// Hello World - Composant de fallback pour afficher des données de démonstration
import React from 'react';
import { transformApiDataToChartData } from '../utils/dataTransform';
import BarChart from './BarChart';
import StatisticsCards from './StatisticsCards';
import { statisticsService } from '../services/statisticsService';

interface DataFallbackProps {
  onLoadRealData?: () => void;
  loading?: boolean;
}

const DataFallback: React.FC<DataFallbackProps> = ({ onLoadRealData, loading = false }) => {
  // Données de démonstration
  const demoData = {
    "2024": {
      "01": [
        ["2024/01/01, 00:00:00", 300],
        ["2024/01/02, 00:00:00", 400],
        ["2024/01/03, 00:00:00", 550]
      ],
      "02": [
        ["2024/02/01, 00:00:00", 300],
        ["2024/02/02, 00:00:00", 400],
        ["2024/02/03, 00:00:00", 550]
      ]
    }
  };

  const statistics = statisticsService.calculateStatistics(demoData as any);
  const chartData = transformApiDataToChartData(demoData as any);

  return (
    <>
      {/* Statistics Cards */}
      <StatisticsCards 
        statistics={statistics}
        loading={false}
      />

      {/* Chart */}
      <BarChart 
        data={chartData} 
        isLoading={false} 
        error={null}
        title="Demo data - 6 data points"
      />
    </>
  );
};

export default DataFallback;
