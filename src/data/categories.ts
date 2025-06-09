import { Category } from '../types';

export const EXPENSE_CATEGORIES: Category[] = [
  { id: 'food', name: 'Alimentación', icon: 'UtensilsCrossed', color: 'bg-orange-500' },
  { id: 'transport', name: 'Transporte', icon: 'Car', color: 'bg-blue-500' },
  { id: 'entertainment', name: 'Entretenimiento', icon: 'GameController2', color: 'bg-purple-500' },
  { id: 'shopping', name: 'Compras', icon: 'ShoppingBag', color: 'bg-pink-500' },
  { id: 'health', name: 'Salud', icon: 'Heart', color: 'bg-red-500' },
  { id: 'education', name: 'Educación', icon: 'BookOpen', color: 'bg-indigo-500' },
  { id: 'utilities', name: 'Servicios', icon: 'Zap', color: 'bg-yellow-500' },
  { id: 'other', name: 'Otros', icon: 'MoreHorizontal', color: 'bg-gray-500' }
];

export const INCOME_CATEGORIES: Category[] = [
  { id: 'salary', name: 'Salario', icon: 'Briefcase', color: 'bg-green-500' },
  { id: 'freelance', name: 'Freelance', icon: 'Laptop', color: 'bg-teal-500' },
  { id: 'investment', name: 'Inversiones', icon: 'TrendingUp', color: 'bg-emerald-500' },
  { id: 'gift', name: 'Regalo', icon: 'Gift', color: 'bg-rose-500' },
  { id: 'other', name: 'Otros', icon: 'MoreHorizontal', color: 'bg-gray-500' }
];