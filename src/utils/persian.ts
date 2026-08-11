// Helper functions for Persian language formatting and digits

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/**
 * Converts English digits to Persian digits
 */
export function toPersianDigits(input: string | number): string {
  if (input === null || input === undefined) return '';
  const str = input.toString();
  return str.replace(/\d/g, (x) => PERSIAN_DIGITS[parseInt(x, 10)]);
}

/**
 * Formats a price in Tomans with thousands separators and Persian digits
 * e.g., 1250000 -> "۱,۲۵۰,۰۰۰ تومان"
 */
export function formatPrice(amountInToman: number, includeUnit: boolean = true): string {
  if (isNaN(amountInToman)) return '۰';
  const formattedWithCommas = new Intl.NumberFormat('en-US').format(amountInToman);
  const persianStr = toPersianDigits(formattedWithCommas);
  return includeUnit ? `${persianStr} تومان` : persianStr;
}

/**
 * Formats a number with Persian digits and commas
 */
export function formatNumber(num: number): string {
  if (isNaN(num)) return '۰';
  const formatted = new Intl.NumberFormat('en-US').format(num);
  return toPersianDigits(formatted);
}

/**
 * Calculates time remaining for incredible offer countdown
 */
export function formatCountdown(secondsRemaining: number): { hours: string; minutes: string; seconds: string } {
  const h = Math.floor(secondsRemaining / 3600);
  const m = Math.floor((secondsRemaining % 3600) / 60);
  const s = secondsRemaining % 60;

  const hStr = h < 10 ? `0${h}` : `${h}`;
  const mStr = m < 10 ? `0${m}` : `${m}`;
  const sStr = s < 10 ? `0${s}` : `${s}`;

  return {
    hours: toPersianDigits(hStr),
    minutes: toPersianDigits(mStr),
    seconds: toPersianDigits(sStr)
  };
}
