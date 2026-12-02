export {
  mapResolveToPersonInfo,
  mapToPersonInfo,
  resolveFailedAvatarUrl,
} from '../person/utils.js';

export const ucFirst = (value: string): string => value.charAt(0).toUpperCase() + value.slice(1);

export const booleanishConverter = (value: string | null): boolean =>
  value !== null && value !== 'false';
