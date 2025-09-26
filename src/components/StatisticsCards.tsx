// Hello World - Composant de cartes de statistiques
import React from 'react';
import type { Statistics } from '../services/statisticsService';

interface StatisticsCardsProps {
  statistics: Statistics | null;
  loading?: boolean;
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  loading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, loading = false }) => (
  <div style={{
    backgroundColor: 'white',
    padding: '35px',
    borderRadius: '12px',
    border: '1px solid #e0e0e0',
    borderLeft: `8px solid ${color}`,
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-3px)';
    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
  }}
  >
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '20px'
    }}>
      <div style={{
        fontSize: '1.2rem',
        color: '#666',
        fontWeight: '500'
      }}>
        {title}
      </div>
      <div style={{
        fontSize: '2.5rem',
        color: color
      }}>
        {icon}
      </div>
    </div>
    <div style={{
      fontSize: '3rem',
      fontWeight: 'bold',
      color: color,
      lineHeight: '1.1'
    }}>
      {loading ? (
        <div style={{
          width: '120px',
          height: '40px',
          backgroundColor: '#f0f0f0',
          borderRadius: '6px'
        }} />
      ) : (
        value
      )}
    </div>
  </div>
);

const StatisticsCards: React.FC<StatisticsCardsProps> = ({ statistics, loading = false }) => {
  if (!statistics && !loading) {
    return null;
  }

  const cards = [
    {
      title: 'Total data points',
      value: statistics?.totalDataPoints || 0,
      icon: '📊',
      color: '#4a6fc0'
    },
    {
      title: 'Average value',
      value: statistics?.averageValue || 0,
      icon: '📈',
      color: '#28a745'
    },
    {
      title: 'Maximum value',
      value: statistics?.maxValue || 0,
      icon: '⬆️',
      color: '#dc3545'
    },
    {
      title: 'Minimum value',
      value: statistics?.minValue || 0,
      icon: '⬇️',
      color: '#ffc107'
    },
    {
      title: 'Total value',
      value: statistics?.totalValue || 0,
      icon: '💰',
      color: '#6f42c1'
    },
    {
      title: 'Available years',
      value: statistics?.years.length || 0,
      icon: '📅',
      color: '#17a2b8'
    }
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '30px',
      marginTop: '40px'
    }}>
      {cards.map((card, index) => (
        <StatCard
          key={index}
          title={card.title}
          value={card.value}
          icon={card.icon}
          color={card.color}
          loading={loading}
        />
      ))}
    </div>
  );
};

export default StatisticsCards;
