import {
  assign,
  cloneDeep,
  debounce,
  type DebounceSettings,
  isArray,
  isBoolean,
  isDate,
  isEmpty,
  isObject,
  isUndefined,
  merge,
  throttle,
  type ThrottleSettings,
} from 'lodash-es';

export const _assign = assign;

export function _cloneDeep<T>(obj: T): T {
  return cloneDeep(obj);
}

export function _debounce<T extends (...args: any[]) => any>(func: T, wait = 300, options?: DebounceSettings) {
  return debounce(func, wait, options);
}

export function _isArray(obj: unknown): obj is unknown[] {
  return isArray(obj);
}

export function _isBoolean(obj: unknown): obj is boolean {
  return isBoolean(obj);
}

export function _isDate(obj: unknown): obj is Date {
  return isDate(obj);
}

export function _isEmpty(obj: unknown) {
  return isEmpty(obj);
}

export function _isObject(obj: unknown): obj is Record<string, unknown> {
  return isObject(obj);
}

export function _isUndefined(obj: unknown): obj is undefined {
  return isUndefined(obj);
}

export const _merge = merge;

export function _throttle<T extends (...args: any[]) => any>(func: T, wait = 300, options?: ThrottleSettings) {
  return throttle(func, wait, options);
}
