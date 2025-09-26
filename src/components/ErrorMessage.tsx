// Hello World - Composant d'affichage des erreurs
import React from 'react';

interface ErrorMessageProps {
  error: string;
  onRetry?: () => void;
  title?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  error, 
  onRetry, 
  title = 'Erreur de chargement' 
}) => {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #ffebee 0%, #ffcdd2 100%)',
      color: '#c62828',
      padding: '30px',
      borderRadius: '12px',
      margin: '20px 0',
      border: '1px solid #ffcdd2',
      borderLeft: '4px solid #c62828',
      textAlign: 'center'
    }}>
      <div style={{
        fontSize: '2rem',
        marginBottom: '15px'
      }}>
        ⚠️
      </div>
      
      <h3 style={{
        fontSize: '1.3rem',
        fontWeight: '600',
        marginBottom: '10px',
        color: '#c62828'
      }}>
        {title}
      </h3>
      
      <p style={{
        fontSize: '1rem',
        marginBottom: '20px',
        lineHeight: '1.5',
        color: '#d32f2f'
      }}>
        {error}
      </p>
      
      {onRetry && (
        <button
          onClick={onRetry}
          style={{
            background: '#c62828',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#b71c1c';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#c62828';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          🔄 Réessayer
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
