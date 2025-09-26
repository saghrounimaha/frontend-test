// Hello World - Service pour calculer les statistiques des données
import type { ApiData, YearData, MonthData } from '../types/api';

export interface Statistics {
  totalDataPoints: number;
  averageValue: number;
  maxValue: number;
  minValue: number;
  years: string[];
  months: string[];
  totalValue: number;
}

export class StatisticsService {
  private static instance: StatisticsService;
  
  private constructor() {}
  
  public static getInstance(): StatisticsService {
    if (!StatisticsService.instance) {
      StatisticsService.instance = new StatisticsService();
    }
    return StatisticsService.instance;
  }

  /**
   * Calcule les statistiques à partir des données de l'API
   */
  calculateStatistics(data: ApiData): Statistics {
    const allValues: number[] = [];
    let totalDataPoints = 0;
    const years = Object.keys(data);
    const months = new Set<string>();

    // Parcourir toutes les données
    Object.entries(data).forEach(([, yData]) => {
      const yearData: YearData = yData as YearData;

      const iterateMonths = (monthsObj: Record<string, MonthData>) => {
        Object.entries(monthsObj).forEach(([month, monthData]) => {
          months.add(month);
          const addValue = (value: number) => {
            allValues.push(value);
            totalDataPoints++;
          };

          const md: MonthData = monthData as MonthData;
          if (Array.isArray(md)) {
            md.forEach(([, value]) => addValue(value));
          } else {
            Object.values(md).forEach(value => addValue(value));
          }
        });
      };

      if (Array.isArray(yearData)) {
        yearData.forEach(monthObj => {
          iterateMonths(monthObj as Record<string, MonthData>);
        });
      } else {
        iterateMonths(yearData as Record<string, MonthData>);
      }
    });

    if (allValues.length === 0) {
      return {
        totalDataPoints: 0,
        averageValue: 0,
        maxValue: 0,
        minValue: 0,
        years: [],
        months: [],
        totalValue: 0,
      };
    }

    const totalValue = allValues.reduce((sum, val) => sum + val, 0);
    const averageValue = totalValue / allValues.length;
    const maxValue = Math.max(...allValues);
    const minValue = Math.min(...allValues);

    return {
      totalDataPoints,
      averageValue: Number(averageValue.toFixed(2)),
      maxValue,
      minValue,
      years: years.sort(),
      months: Array.from(months).sort(),
      totalValue,
    };
  }

  /**
   * Filtre les données selon l'année et le mois
   */
  filterDataByDate(data: ApiData, year: string, month?: string): ApiData {
    const yearData = data[year];
    if (!yearData) {
      return {};
    }

    if (!month || month === 'all') {
      return { [year]: yearData };
    }

    // Handle both array and object formats
    const yearDataTyped: YearData = yearData as YearData;
    if (Array.isArray(yearDataTyped)) {
      const monthObj = yearDataTyped.find(m => Object.keys(m).includes(month));
      if (!monthObj) return {};
      return { [year]: [{ [month]: monthObj[month] }] };
    } else {
      const monthData = (yearDataTyped as Record<string, MonthData>)[month];
      if (!monthData) return {};
      return { [year]: { [month]: monthData } };
    }
  }
}

export const statisticsService = StatisticsService.getInstance();
