import { defineFusionCircularProgress } from './fusion-circular-progress.js';
import { defineFusionDotsProgress } from './fusion-dots-progress.js';
import { defineFusionStarProgress } from './fusion-star-progress.js';

defineFusionCircularProgress();
defineFusionDotsProgress();
defineFusionStarProgress();

export {
  defineFusionCircularProgress,
  FUSION_CIRCULAR_PROGRESS_TAG,
  FusionCircularProgress,
  type FusionProgressColor,
  type FusionProgressSize,
} from './fusion-circular-progress.js';
export {
  defineFusionDotsProgress,
  FUSION_DOTS_PROGRESS_TAG,
  FusionDotsProgress,
} from './fusion-dots-progress.js';
export {
  defineFusionStarProgress,
  FUSION_STAR_PROGRESS_TAG,
  FusionStarProgress,
} from './fusion-star-progress.js';
