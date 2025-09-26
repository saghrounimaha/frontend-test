// Hello World - Types pour les données de l'API candidate test

// API can return either an object map of date->value or an array of [date, value]
export type MonthDataObject = { [dateTime: string]: number };
export type MonthDataArray = Array<[string, number]>;
export type MonthData = MonthDataObject | MonthDataArray;

export type YearDataObject = { [month: string]: MonthData };
export type YearDataArray = Array<Record<string, MonthData>>;
export type YearData = YearDataObject | YearDataArray;

export interface ApiData {
  [year: string]: YearData;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  month: string;
  year: string;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string;
    borderColor: string;
    borderWidth: number;
  }[];
}
