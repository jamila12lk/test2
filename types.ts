export interface Ingredient {
  name: string;
  inci: string;
  percentage: string;
  role: string;
  description: string;
  icon: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export enum ChartType {
  EFFICACY = 'Efficacy',
  IRRITATION = 'Irritation'
}