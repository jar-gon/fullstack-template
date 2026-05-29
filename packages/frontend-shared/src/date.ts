import dayjs, { type ConfigType } from 'dayjs';

const DATE_PATTERN = 'YYYY-MM-DD';
const DATE_TIME = 'HH:mm:ss';
const DATE_TIME_PATTERN = 'YYYY-MM-DD HH:mm:ss';

export function formatDate(date: ConfigType, pattern = DATE_PATTERN) {
  return dayjs(date).format(pattern);
}

export function formatDateTime(date: ConfigType, pattern = DATE_TIME_PATTERN) {
  return dayjs(date).format(pattern);
}

export function formatTime(date: ConfigType, pattern = DATE_TIME) {
  return dayjs(date).format(pattern);
}
