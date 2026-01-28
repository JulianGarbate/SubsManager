import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, differenceInDays, addMonths, addYears } from 'date-fns';
import { es } from 'date-fns/locale';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  const symbols: Record<string, string> = {
    USD: '$',
    EUR: '€',
    MXN: '$',
    ARS: '$',
  };
  
  return `${symbols[currency] || '$'}${amount.toFixed(2)}`;
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'dd MMM yyyy', { locale: es });
}

export function getDaysUntilRenewal(renewalDate: string | Date): number {
  return differenceInDays(new Date(renewalDate), new Date());
}

export function calculateNextRenewal(currentDate: string | Date, cycle: 'mensual' | 'anual' = 'mensual'): Date {
  const date = new Date(currentDate);
  return cycle === 'mensual' ? addMonths(date, 1) : addYears(date, 1);
}

export function calculateAnnualCost(monthlyPrice: number): number {
  return monthlyPrice * 12;
}

export function calculateMonthlyCost(annualPrice: number): number {
  return annualPrice / 12;
}

export function getRenewalStatus(daysUntil: number): {
  status: 'critical' | 'warning' | 'normal';
  color: string;
} {
  if (daysUntil <= 1) {
    return { status: 'critical', color: 'text-red-500' };
  } else if (daysUntil <= 5) {
    return { status: 'warning', color: 'text-amber-500' };
  }
  return { status: 'normal', color: 'text-green-500' };
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function groupByCategory<T extends { categoria?: string }>(items: T[]): Record<string, T[]> {
  return items.reduce((acc, item) => {
    const category = item.categoria || 'Otros';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, T[]>);
}

export function calculateCategoryTotals(subscriptions: Array<{ precio: number; categoria?: string }>): Array<{
  categoria: string;
  total: number;
  cantidad: number;
}> {
  const grouped = groupByCategory(subscriptions);
  
  return Object.entries(grouped).map(([categoria, subs]) => ({
    categoria,
    total: subs.reduce((sum, sub) => sum + sub.precio, 0),
    cantidad: subs.length,
  }));
}
