import {
  FUSION_STEP_TAG,
  FUSION_STEPPER_TAG,
  FusionStep,
  FusionStepper,
  type FusionStepperChangeDetail,
  type StepKey,
  type StepKeys,
} from '@equinor/fusion-components-web/stepper';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

const BaseStepper = /* @__PURE__ */ createComponent({
  tagName: FUSION_STEPPER_TAG,
  elementClass: FusionStepper,
  react: React,
  events: {
    // EventName casts are required by @lit/react to type custom element event handlers.
    onStepChange: 'change' as EventName<CustomEvent<FusionStepperChangeDetail>>,
  },
});

const BaseStep = /* @__PURE__ */ createComponent({
  tagName: FUSION_STEP_TAG,
  elementClass: FusionStep,
  react: React,
});

export interface StepperProps {
  /** Called when the active step changes with `(stepKey, allSteps)`. */
  readonly onChange?: (stepKey: string, allSteps: StepKey[]) => void;
  /** Disables clicking step headers directly and auto-completes prior steps. */
  readonly forceOrder?: boolean;
  /** Initial active step key for uncontrolled usage. */
  readonly initialStepKey?: string;
  /** Controlled active step key. */
  readonly stepKey?: string;
  /** Hides the built-in Previous / Next navigation buttons. */
  readonly hideNavButtons?: boolean;
  /** Renders steps vertically alongside the step content area. */
  readonly verticalSteps?: boolean;
  /** Renders each step's title inline beside its badge in horizontal mode. */
  readonly horizontalTitle?: boolean;
  /** Renders a divider border between the step bar and step content. */
  readonly divider?: boolean;
  readonly children?: React.ReactNode;
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

export interface StepProps {
  readonly title: string;
  readonly stepKey: string;
  readonly description?: string;
  readonly disabled?: boolean;
  readonly position?: number;
  readonly done?: boolean;
  readonly badge?: string;
  readonly children?: React.ReactNode;
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

/**
 * Multi-step workflow stepper wrapping `<fwc-stepper>`, preserving upstream
 * `fusion-react-stepper` ergonomics with EDS v2 Light & Dark styling.
 */
export function Stepper({
  onChange,
  forceOrder,
  initialStepKey,
  stepKey,
  hideNavButtons,
  verticalSteps,
  horizontalTitle,
  divider,
  children,
  className,
  style,
}: StepperProps): React.ReactElement {
  const handleStepChange = React.useCallback(
    (event: CustomEvent<FusionStepperChangeDetail>) => {
      onChange?.(event.detail.stepKey, event.detail.allSteps);
    },
    [onChange],
  );

  return (
    <BaseStepper
      forceOrder={forceOrder}
      initialStepKey={initialStepKey}
      stepKey={stepKey}
      hideNavButtons={hideNavButtons}
      verticalSteps={verticalSteps}
      horizontalTitle={horizontalTitle}
      divider={divider}
      onStepChange={handleStepChange}
      className={className}
      style={style}
    >
      {children}
    </BaseStepper>
  );
}

/**
 * Individual step item inside `<Stepper>`, wrapping `<fwc-step>`.
 */
export function Step({
  title,
  stepKey,
  description,
  disabled,
  position,
  done,
  badge,
  children,
  className,
  style,
}: StepProps): React.ReactElement {
  return (
    <BaseStep
      title={title}
      stepKey={stepKey}
      description={description}
      disabled={disabled}
      position={position}
      done={done}
      badge={badge}
      className={className}
      style={style}
    >
      {children}
    </BaseStep>
  );
}

export type { FusionStepperChangeDetail, StepKey, StepKeys };
