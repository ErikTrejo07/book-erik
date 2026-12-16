import { YearMonth } from '../interfaces/experience.interface';

const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

function formatYearMonth({ year, month }: YearMonth): string {
  return `${MONTHS[month - 1]} ${year}`;
}

/** "Jun 2012 - Nov 2016" o "Abr 2026 - Actualidad" si no hay fecha de fin. */
export function formatPeriod(start: YearMonth, end?: YearMonth): string {
  return `${formatYearMonth(start)} - ${end ? formatYearMonth(end) : 'Actualidad'}`;
}
