import * as allEdsIcons from '@equinor/eds-icons';
import { type FusionIconData, registerIcons } from './fusion-icon.js';

let registeredAll = false;

/**
 * Registers the full `@equinor/eds-icons` catalog into `<fusion-icon>`.
 *
 * Kept in a dedicated module so tree-shaken subpath imports (`.../icon`, `.../button`)
 * stay lean while the full library entrypoint and direct-DOM bundle support all EDS icons.
 */
export function registerAllEdsIcons(): void {
  if (registeredAll) {
    return;
  }
  const map: Record<string, FusionIconData> = {};
  for (const [key, value] of Object.entries(allEdsIcons)) {
    if (
      value &&
      typeof value === 'object' &&
      'svgPathData' in value &&
      'width' in value &&
      'height' in value
    ) {
      map[key] = value as FusionIconData;
    }
  }
  registerIcons(map);
  registeredAll = true;
}
