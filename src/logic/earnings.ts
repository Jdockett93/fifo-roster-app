import { EarningsConfig, ShiftDay } from '../models/roster';
import { parseISO, isSameMonth } from 'date-fns';

export interface EarningsSummary {
  monthLabel: string;      // "November 2025"
  onDays: number;
  nightDays: number;
  totalHours: number;
  basePay: number;
  overtimePay: number;
  allowances: number;
  total: number;
}

export function calculateMonthlyEarnings(
  shifts: ShiftDay[],
  config: EarningsConfig,
  month: Date
): EarningsSummary {
  const onShifts = shifts.filter(s => {
    const d = parseISO(s.date);
    return isSameMonth(d, month) && (s.type === 'ON' || s.type === 'NIGHT');
  });

  const onDays = onShifts.length;
  const nightDays = onShifts.filter(s => s.type === 'NIGHT').length;

  const hours = onDays * config.hoursPerShift;

  // For v1: everything at base rate, overtime optional later
  const basePay = hours * config.hourlyRate;
  const overtimePay = 0;

  const allowancesPerDay = config.allowancesPerDay ?? 0;
  const allowances = allowancesPerDay * onDays;

  const total = basePay + overtimePay + allowances;

  return {
    monthLabel: month.toLocaleString('default', { month: 'long', year: 'numeric' }),
    onDays,
    nightDays,
    totalHours: hours,
    basePay,
    overtimePay,
    allowances,
    total,
  };
}
