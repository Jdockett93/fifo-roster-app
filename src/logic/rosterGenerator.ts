import { addDays, format, parseISO } from 'date-fns';
import { RosterConfig, ShiftDay } from '../models/roster';

export function generateShifts(config: RosterConfig): ShiftDay[] {
  const { startDate, daysOn, daysOff, flyIn, flyOut } = config;

  const shifts: ShiftDay[] = [];
  let current = parseISO(startDate);
  const endDate = addDays(new Date(), 365);

  while (current < endDate) {
    // --- FLY-IN BEFORE FIRST ON DAY ---
    if (flyIn === 'before') {
      const travelDate = format(addDays(current, -1), 'yyyy-MM-dd');
      shifts.push({ date: travelDate, type: 'FLY_IN' });
    }

    // --- ON BLOCK (with optional morning fly-in) ---
    for (let i = 0; i < daysOn; i++) {
      const dateStr = format(current, 'yyyy-MM-dd');

      // If fly-in is "morning", mark **first ON day** as FLY_IN instead of ON
      const isFirstOn = i === 0 && flyIn === 'morning';
      const type = isFirstOn ? 'FLY_IN' : 'ON';

      shifts.push({ date: dateStr, type });
      current = addDays(current, 1);
    }

    // --- FLY-OUT ON LAST ON DAY (same-day) ---
    if (flyOut === 'same-day') {
      const lastIndex = shifts.length - 1;
      if (lastIndex >= 0) {
        // Override last ON / FLY_IN of this block as FLY_OUT
        shifts[lastIndex].type = 'FLY_OUT';
      }
    }

    // --- OFF BLOCK (with optional fly-out on first OFF day) ---
    for (let j = 0; j < daysOff; j++) {
      const dateStr = format(current, 'yyyy-MM-dd');

      // If fly-out is "after", mark **first OFF day** as FLY_OUT instead of OFF
      const isFirstOff = j === 0 && flyOut === 'after';
      const type = isFirstOff ? 'FLY_OUT' : 'OFF';

      shifts.push({ date: dateStr, type });
      current = addDays(current, 1);
    }
  }

  return shifts;
}
