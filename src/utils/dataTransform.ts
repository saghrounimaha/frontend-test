// Hello World - Utilitaires pour transformer les données de l'API
import type { ApiData, ChartData, ChartDataPoint, MonthData, YearData } from '../types/api';

export const transformApiDataToChartData = (apiData: ApiData): ChartData => {
  const dataPoints: ChartDataPoint[] = [];
  
  // Supporter à la fois {date: value} et [[date, value], ...]
  Object.entries(apiData).forEach(([year, yData]) => {
    const yearData: YearData = yData as YearData;

    const iterateMonths = (monthsObj: Record<string, MonthData>) => {
      Object.entries(monthsObj).forEach(([month, monthData]) => {
      const addPoint = (dateTime: string, value: number) => {
        // Nettoyer la date "2024/01/01, 00:00:00" -> ISO
        const iso = dateTime.replace(/\//g, '-').replace(',', '');
        const parsed = new Date(iso);
        if (!isNaN(parsed.getTime())) {
          dataPoints.push({ date: parsed.toISOString(), value, month, year });
        }
      };

      const md: MonthData = monthData as MonthData;
      if (Array.isArray(md)) {
        md.forEach(([d, v]) => addPoint(d, v));
      } else {
        Object.entries(md).forEach(([d, v]) => addPoint(d, v));
      }
      });
    };

    if (Array.isArray(yearData)) {
      // e.g. [{"01": {...}}, {"02": {...}}]
      yearData.forEach(monthObj => iterateMonths(monthObj as Record<string, MonthData>));
    } else {
      iterateMonths(yearData as Record<string, MonthData>);
    }
  });

  // Trier les données par date
  dataPoints.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Extraire les labels et les valeurs
  const labels = dataPoints.map(point => {
    const date = new Date(point.date);
    return date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  });

  const values = dataPoints.map(point => point.value);

  return {
    labels,
    datasets: [
      {
        label: 'Valeurs par date',
        data: values,
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };
};
