// Hello World - Composant de graphique en barres professionnel
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { ChartData } from '../types/api';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

// Enregistrer les composants Chart.js nécessaires
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface BarChartProps {
  data: ChartData;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  title?: string;
}

const BarChart: React.FC<BarChartProps> = ({ 
  data, 
  isLoading = false, 
  error = null, 
  onRetry,
  title = 'Candidate Test Data - Bar Chart'
}) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: 'normal' as const
          }
        }
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 18,
          weight: 'bold' as const
        },
        color: '#2c3e50',
        padding: {
          top: 10,
          bottom: 30
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: '#4a6fc0',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          title: (context: any) => {
            return `Date: ${context[0].label}`;
          },
          label: (context: any) => {
            return `Valeur: ${context.parsed.y}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Valeur',
          font: {
            size: 14,
            weight: 'bold' as const
          },
          color: '#495057'
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
          drawBorder: false
        },
        ticks: {
          color: '#6c757d',
          font: {
            size: 12
          }
        }
      },
      x: {
        title: {
          display: true,
          text: 'Date',
          font: {
            size: 14,
            weight: 'bold' as const
          },
          color: '#495057'
        },
        grid: {
          display: false
        },
        ticks: {
          color: '#6c757d',
          font: {
            size: 11
          },
          maxRotation: 45,
          minRotation: 45
        }
      },
    },
    interaction: {
      intersect: false,
      mode: 'index' as const
    }
  };

  if (isLoading) {
    return (
      <div style={{
        width: '100%',
        padding: '20px',
        backgroundColor: '#fff',
        border: '1px solid #ddd',
        borderRadius: '4px'
      }}>
        <LoadingSpinner message="Loading chart..." />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        width: '100%',
        padding: '20px',
        backgroundColor: '#fff',
        border: '1px solid #ddd',
        borderRadius: '4px'
      }}>
        <ErrorMessage
          error={error}
          onRetry={onRetry}
          title="Error loading chart"
        />
      </div>
    );
  }

  return (
    <div style={{
      width: '100%',
      padding: '40px',
      backgroundColor: '#fff',
      border: '1px solid #e0e0e0',
      borderRadius: '12px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      marginTop: '40px'
    }}>
      <div style={{
        height: '600px',
        position: 'relative'
      }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default BarChart;
