import { defineFusionPage } from './fusion-page.js';
import { defineFusionPageHeader } from './fusion-page-header.js';

defineFusionPage();
defineFusionPageHeader();

export { defineFusionPage, FUSION_PAGE_TAG, FusionPage } from './fusion-page.js';
export {
  defineFusionPageHeader,
  FUSION_PAGE_HEADER_TAG,
  FusionPageHeader,
} from './fusion-page-header.js';
