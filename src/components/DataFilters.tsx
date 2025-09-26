// Hello World - Composant de filtres pour les données
import React from 'react';
import type { Statistics } from '../services/statisticsService';

interface DataFiltersProps {
  statistics: Statistics | null;
  filters: { year: string; month: string };
  onFilterChange: (filters: Partial<{ year: string; month: string }>) => void;
  onRefresh?: () => void;
  loading?: boolean;
}

const DataFilters: React.FC<DataFiltersProps> = ({ 
  statistics, 
  filters,
  onFilterChange, 
  onRefresh,
  loading = false 
}) => {
  const handleYearChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const year = event.target.value;
    onFilterChange({ year });
  };

  const handleMonthChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const month = event.target.value;
    onFilterChange({ month });
  };

  const monthNames: Record<string, string> = {
    '01': 'January',
    '02': 'February',
    '03': 'March',
    '04': 'April',
    '05': 'May',
    '06': 'June',
    '07': 'July',
    '08': 'August',
    '09': 'September',
    '10': 'October',
    '11': 'November',
    '12': 'December',
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '40px',
      flexWrap: 'wrap',
      gap: '25px',
      padding: '30px',
      backgroundColor: '#f8f9fa',
      borderRadius: '12px',
      border: '1px solid #e0e0e0',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
    }}>
      <div style={{
        display: 'flex',
        gap: '15px',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ 
            fontSize: '1.1rem', 
            fontWeight: '600', 
            color: '#333' 
          }}>
            Year
          </label>
          <select
            value={filters.year}
            onChange={handleYearChange}
            disabled={loading}
            style={{
              padding: '15px 20px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              fontSize: '1.1rem',
              minWidth: '200px',
              backgroundColor: loading ? '#f8f9fa' : 'white',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'border-color 0.3s ease'
            }}
          >
            {statistics?.years.map(year => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ 
            fontSize: '1.1rem', 
            fontWeight: '600', 
            color: '#333' 
          }}>
            Month
          </label>
          <select
            value={filters.month}
            onChange={handleMonthChange}
            disabled={loading}
            style={{
              padding: '15px 20px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              fontSize: '1.1rem',
              minWidth: '200px',
              backgroundColor: loading ? '#f8f9fa' : 'white',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'border-color 0.3s ease'
            }}
          >
            <option value="all">All months</option>
            {statistics?.months.map(month => (
              <option key={month} value={month}>
                {monthNames[month] || month}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        fontSize: '1.1rem',
        color: '#666'
      }}>
        <span>Filtered data:</span>
        <span style={{
          fontWeight: '700',
          color: '#333',
          fontSize: '1.2rem'
        }}>
          {statistics?.totalDataPoints || 0} points
        </span>
        
        {onRefresh && (
          <button
            onClick={onRefresh}
            disabled={loading}
            style={{
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 8px rgba(40, 167, 69, 0.3)'
            }}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        )}
      </div>
    </div>
  );
};

export default DataFilters;
