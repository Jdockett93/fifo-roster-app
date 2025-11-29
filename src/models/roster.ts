// The shift types your app currently supports
export type ShiftType = 'ON' | 'OFF' | 'FLY_IN' | 'FLY_OUT' | 'NIGHT';

// One day in the calendar
export interface ShiftDay {
  date: string;        // YYYY-MM-DD
  type: ShiftType;
}

// User’s roster setup
export interface RosterConfig {
  startDate: string;   // YYYY-MM-DD
  daysOn: number;
  daysOff: number;
  swingName: string;

  flyIn:  'before' | 'morning';
  flyOut: 'same-day' | 'after';
}

// Earnings setup
export interface EarningsConfig {
  hourlyRate: number;
  hoursPerShift: number;
  overtimeRate?: number;
  allowancesPerDay?: number;
}

// App settings (future use)
export interface AppSettings {
  darkMode: boolean;
  notificationsEnabled: boolean;
}

// File/document item
export interface DocItem {
  id: string;        
  label: string;     
  uri: string;       
  mimeType?: string; 
}

// What we save/load into storage
export interface AppState {
  rosterConfig: RosterConfig | null;
  shifts: ShiftDay[];
  earningsConfig: EarningsConfig | null;
  settings: AppSettings;
  docs: DocItem[];
}

// For partner sharing feature
export interface PartnerSharePayload {
  rosterConfig: RosterConfig;
  earningsConfig?: EarningsConfig | null;
}
