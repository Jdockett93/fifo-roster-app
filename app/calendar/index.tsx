import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useApp } from '../../src/context/AppContext';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  startOfMonth,
} from 'date-fns';
import { ShiftDay, ShiftType } from '../../src/models/roster';

export default function CalendarScreen() {
  const { shifts } = useApp();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const shiftsByDate = useMemo(() => {
    const map: Record<string, ShiftDay> = {};
    shifts.forEach((s) => {
      map[s.date] = s;
    });
    return map;
  }, [shifts]);

  const handlePrevMonth = () => {
    setCurrentMonth((prev) => addMonths(prev, -1));
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => addMonths(prev, 1));
  };

  return (
    <View style={styles.container}>
      {/* Header with month + buttons */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handlePrevMonth} style={styles.navButton}>
          <Text style={styles.navButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {format(currentMonth, 'MMMM yyyy')}
        </Text>
        <TouchableOpacity onPress={handleNextMonth} style={styles.navButton}>
          <Text style={styles.navButtonText}>{'>'}</Text>
        </TouchableOpacity>
      </View>

      {/* Weekday labels */}
      <View style={styles.weekHeaderRow}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
          <Text key={day} style={styles.weekHeaderText}>
            {day}
          </Text>
        ))}
      </View>

      <ScrollView>
        <CalendarMonth
          monthDate={currentMonth}
          shiftsByDate={shiftsByDate}
        />
      </ScrollView>

      {/* Legend */}
      <View style={styles.legendContainer}>
        <LegendItem label="On" type="ON" />
        <LegendItem label="Off" type="OFF" />
        <LegendItem label="Night" type="NIGHT" />
        <LegendItem label="Fly-In" type="FLY_IN" />
        <LegendItem label="Fly-Out" type="FLY_OUT" />
      </View>
    </View>
  );
}

// ----------------- CalendarMonth component -----------------

interface CalendarMonthProps {
  monthDate: Date;
  shiftsByDate: Record<string, ShiftDay>;
}

const CalendarMonth: React.FC<CalendarMonthProps> = ({ monthDate, shiftsByDate }) => {
  const start = startOfMonth(monthDate);
  const end = endOfMonth(monthDate);

  const daysInMonth = eachDayOfInterval({ start, end });

  const firstWeekDayIndex = (start.getDay() + 6) % 7;

  const cells: (Date | null)[] = [];

  for (let i = 0; i < firstWeekDayIndex; i++) {
    cells.push(null);
  }

  daysInMonth.forEach((d) => cells.push(d));

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const rows: (Date | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    rows.push(cells.slice(i, i + 7));
  }

  return (
    <View style={styles.calendarGrid}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.weekRow}>
          {row.map((day, colIndex) => {
            if (!day) {
              return <View key={colIndex} style={styles.dayCell} />;
            }

            const dateKey = format(day, 'yyyy-MM-dd');
            const shift = shiftsByDate[dateKey];
            const dayNumber = day.getDate();

            const type: ShiftType | 'NONE' = shift ? shift.type : 'NONE';
            const bgStyle = getShiftBackgroundStyle(type);

            return (
              <View key={colIndex} style={[styles.dayCell, bgStyle]}>
                <Text style={styles.dayNumberText}>{dayNumber}</Text>
                {shift && (
                  <Text style={styles.shiftLabelText}>
                    {shortLabel(type)}
                  </Text>
                )}
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
};

// ----------------- Legend + helpers -----------------

const LegendItem: React.FC<{ label: string; type: ShiftType }> = ({ label, type }) => {
  const bgStyle = getShiftBackgroundStyle(type);
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendColorBox, bgStyle]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
};

function getShiftBackgroundStyle(type: ShiftType | 'NONE') {
  switch (type) {
    case 'ON':
      return { backgroundColor: '#22c55e' }; // green
    case 'OFF':
      return { backgroundColor: '#475569' }; // grey
    case 'NIGHT':
      return { backgroundColor: '#a855f7' }; // purple
    case 'FLY_IN':
      return { backgroundColor: '#ef4444' }; // red
    case 'FLY_OUT':
      return { backgroundColor: '#3b82f6' }; // blue
    default:
      return { backgroundColor: '#111827' };
  }
}

function shortLabel(type: ShiftType | 'NONE') {
  switch (type) {
    case 'ON':
      return 'On';
    case 'OFF':
      return 'Off';
    case 'NIGHT':
      return 'Night';
    case 'FLY_IN':
      return 'IN';
    case 'FLY_OUT':
      return 'OUT';
    default:
      return '';
  }
}

// ----------------- Styles -----------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 12,
    backgroundColor: '#0f172a',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f9fafb',
  },
  navButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#1f2937',
  },
  navButtonText: {
    color: '#e5e7eb',
    fontSize: 18,
  },
  weekHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  weekHeaderText: {
    flex: 1,
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: 12,
  },
  calendarGrid: {
    marginTop: 4,
    marginBottom: 16,
  },
  weekRow: {
    flexDirection: 'row',
  },
  dayCell: {
    flex: 1,
    minHeight: 52,
    margin: 2,
    borderRadius: 8,
    padding: 4,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  dayNumberText: {
    color: '#f9fafb',
    fontSize: 14,
    fontWeight: 'bold',
  },
  shiftLabelText: {
    color: '#f9fafb',
    fontSize: 10,
    marginTop: 2,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#1f2937',
    paddingTop: 8,
    paddingBottom: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendColorBox: {
    width: 14,
    height: 14,
    borderRadius: 4,
    marginRight: 4,
  },
  legendText: {
    color: '#e5e7eb',
    fontSize: 12,
  },
});
