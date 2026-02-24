import { DateTime } from 'luxon';

// Internal imports
// import { TimeDifference } from '@interfaces/data.interfaces';

export class Utils {
  formatCurrency(amount: number): string {
    return amount.toLocaleString('en-US', { currency: 'USD', style: 'currency' });
  }

  formatDate({ date = 'today', inFormat = 'd/L/yyyy', outFormat = 'dd/MM/yyyy' } = {}) {
    const newDate = DateTime.now();

    if (date !== 'today') {
      return DateTime.fromFormat(date, inFormat).toFormat(outFormat);
    }
    return newDate.toFormat(outFormat);
  }

  formatDateRange(month: string, firstDay: number, lastDay: number, year: number): string {
    const newFormat = utils.formatDate({ date: `${firstDay} ${month} ${year}`, inFormat: 'd MMMM yyyy', outFormat: 'EEE MMM d' });
    return `${newFormat} to ${lastDay}, ${year}`;
  }

  getMonthIndex(monthName: string): number {
    return Number(utils.formatDate({ date: monthName, inFormat: 'MMMM', outFormat: 'M' })) - 1;
  }

  getLastDayOfMonthPlusOneYear(date = new Date()) {
    // Get the year and month from the current date
    let year = date.getFullYear();
    const month = date.getMonth() + 1; // getMonth() returns 0-based month, so add 1

    // Move to the next year
    year += 1;

    // Set date to the 1st of the next month in the next year
    const nextYearDate = new Date(year, month, 0); // 0 sets the date to the last day of the previous month

    return nextYearDate.toLocaleDateString();
  }

  getOffsetHours(): number {
    const now = new Date();

    // Local offset in minutes
    const localOffsetMinutes = now.getTimezoneOffset();

    // LA offset in minutes — format to parts and find GMT±X
    const laTimeZoneName =
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Los_Angeles',
        timeZoneName: 'shortOffset'
      })
        .formatToParts(now)
        .find((p) => p.type === 'timeZoneName')?.value ?? 'GMT-0';

    const match = laTimeZoneName.match(/GMT([+-]\d+)/);
    const laOffsetHours = match ? parseInt(match[1], 10) : 0;
    const laOffsetMinutes = laOffsetHours * 60;

    // Difference between LA and local
    return (laOffsetMinutes - -localOffsetMinutes) / 60;
  }

  getRandomDateOfBirth({ endYear = 2000, startYear = 1970, withPad = false } = {}): string {
    const year = Math.floor(Math.random() * (endYear - startYear + 1)) + startYear;
    // Months are 1-12
    const month = this.randomNumber();
    // Get the last day of the month
    const day = Math.floor(Math.random() * new Date(year, month, 0).getDate()) + 1;

    // Return the following format: 1/1/1990
    if (withPad) {
      return `${day.toString().padStart(2, '0')}/${month.toString().padStart(2, '0')}/${year}`;
    }
    return `${day.toString()}/${month.toString()}/${year}`;
  }

  randomNumber = (min = 1, max = 12) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  timestamp() {
    return Date.now();
  }

  uniquify = (startString = '', length = 10, charset = 'abcdefghijklmnopqrstuvwxyz') => {
    while (length--) startString += charset[(Math.random() * charset.length) | 0];
    return startString;
  };
}

export const utils = new Utils();
