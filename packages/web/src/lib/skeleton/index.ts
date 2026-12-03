import { defineFusionSkeleton } from './fusion-skeleton.js';
import { defineFusionSkeletonWrapper } from './fusion-skeleton-wrapper.js';

defineFusionSkeleton();
defineFusionSkeletonWrapper();

export {
  defineFusionSkeleton,
  FUSION_SKELETON_TAG,
  FusionSkeleton,
  type FusionSkeletonSize,
  type FusionSkeletonVariant,
} from './fusion-skeleton.js';
export {
  defineFusionSkeletonWrapper,
  FUSION_SKELETON_WRAPPER_TAG,
  FusionSkeletonWrapper,
  type FusionSkeletonWrapperDirection,
} from './fusion-skeleton-wrapper.js';
