import { FUSION_FORMFIELD_TAG, FusionFormField } from '@equinor/fusion-components-web/formfield';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const FormField = /* @__PURE__ */ createComponent({
  tagName: FUSION_FORMFIELD_TAG,
  elementClass: FusionFormField,
  react: React,
});
