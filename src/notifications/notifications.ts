import * as Notifications from 'expo-notifications';
import { ShiftDay } from '../models/roster';
import { parseISO, isAfter, addDays, differenceInSeconds } from 'date-fns';

export async function configureNotifications() {
  const { status } = await Notifications.getPermissionsAsync();
  if (status !== 'granted') {
    await Notifications.requestPermissionsAsync();
  }

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function clearAllReminders() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

/**
 * Find the next ON or NIGHT shift and schedule a reminder X days before.
 */
export async function scheduleNextFlyOutReminder(
  shifts: ShiftDay[],
  daysBefore: number = 1
) {
  if (!shifts.length) return;

  const now = new Date();

  // Find the next future ON/NIGHT shift
  const upcoming = shifts
    .map(s => ({ ...s, dateObj: parseISO(s.date) }))
    .filter(s => isAfter(s.dateObj, now) && (s.type === 'ON' || s.type === 'NIGHT'))
    .sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime())[0];

  if (!upcoming) return;

  const flyOutDate = upcoming.dateObj;
  const triggerDate = addDays(flyOutDate, -daysBefore);

  // If the trigger time is already in the past, don’t schedule
  if (!isAfter(triggerDate, now)) return;

  const secondsUntilTrigger = differenceInSeconds(triggerDate, now);
  if (secondsUntilTrigger <= 0) return;

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Upcoming swing',
      body: `You start your next swing on ${upcoming.date}. Time to get ready.`,
    },
    // ✅ Use time-interval trigger instead of raw Date
    trigger: {
      seconds: secondsUntilTrigger,
      repeats: false,
    },
  });
}
