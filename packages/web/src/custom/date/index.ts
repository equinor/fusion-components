import { defineFusionDateRange } from './fusion-daterange.js';
import { defineFusionDateTime } from './fusion-datetime.js';

defineFusionDateTime();
defineFusionDateRange();

export {
  defineFusionDateRange,
  FUSION_DATERANGE_TAG,
  FusionDateRange,
  type FusionDateRangeVariant,
  type FusionWeekDay,
} from './fusion-daterange.js';
export {
  coerceDate,
  defineFusionDateTime,
  FUSION_DATETIME_FORMATS,
  FUSION_DATETIME_TAG,
  FusionDateTime,
  type FusionDateTimePreset,
  resolveFusionDateLocale,
} from './fusion-datetime.js';
