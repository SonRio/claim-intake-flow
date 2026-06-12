import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import { STEP_IDS, type StepId, type WizardData } from '../types';
import { createInitialData } from '../lib/initial-data';
import { isStepValid } from '../lib/validation';

const STORAGE_KEY = 'intake-wizard-state';

interface WizardState {
  data: WizardData;
  stepIndex: number;
  /** Highest step reached — lets the user jump back to any visited step. */
  maxVisited: number;
  /** Show validation errors only after a blocked "Next" press. */
  showErrors: boolean;
  submitted: boolean;
}

type Action =
  | { type: 'update'; patch: Partial<WizardData> }
  | { type: 'next' }
  | { type: 'back' }
  | { type: 'goTo'; index: number }
  | { type: 'submit' }
  | { type: 'reset' };

function load(): WizardState {
  const fresh: WizardState = {
    data: createInitialData(),
    stepIndex: 0,
    maxVisited: 0,
    showErrors: false,
    submitted: false,
  };
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    const saved = JSON.parse(raw) as Partial<WizardState>;
    return {
      ...fresh,
      ...saved,
      // Always merge data onto a fresh shape so new fields get defaults.
      data: { ...fresh.data, ...(saved.data ?? {}) },
      submitted: false, // never resume into the submitted state
    };
  } catch {
    return fresh;
  }
}

function persist(state: WizardState) {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        data: state.data,
        stepIndex: state.stepIndex,
        maxVisited: state.maxVisited,
      }),
    );
  } catch {
    /* ignore quota / private-mode errors */
  }
}

function reducer(state: WizardState, action: Action): WizardState {
  switch (action.type) {
    case 'update':
      return { ...state, data: { ...state.data, ...action.patch } };

    case 'next': {
      const step = STEP_IDS[state.stepIndex];
      if (!isStepValid(step, state.data)) return { ...state, showErrors: true };
      const stepIndex = Math.min(state.stepIndex + 1, STEP_IDS.length - 1);
      return {
        ...state,
        stepIndex,
        maxVisited: Math.max(state.maxVisited, stepIndex),
        showErrors: false,
      };
    }

    case 'back':
      return { ...state, stepIndex: Math.max(state.stepIndex - 1, 0), showErrors: false };

    case 'goTo':
      // Only allow jumping to an already-visited step.
      if (action.index > state.maxVisited) return state;
      return { ...state, stepIndex: action.index, showErrors: false };

    case 'submit':
      return { ...state, submitted: true };

    case 'reset':
      return {
        data: createInitialData(),
        stepIndex: 0,
        maxVisited: 0,
        showErrors: false,
        submitted: false,
      };
  }
}

function reducerWithPersist(state: WizardState, action: Action): WizardState {
  const next = reducer(state, action);
  if (action.type === 'reset') {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  } else {
    persist(next);
  }
  return next;
}

interface WizardContextValue {
  data: WizardData;
  stepIndex: number;
  stepId: StepId;
  maxVisited: number;
  showErrors: boolean;
  submitted: boolean;
  update: (patch: Partial<WizardData>) => void;
  next: () => void;
  back: () => void;
  goTo: (index: number) => void;
  submit: () => void;
  reset: () => void;
}

const WizardContext = createContext<WizardContextValue | null>(null);

export function WizardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducerWithPersist, undefined, load);

  const update = useCallback((patch: Partial<WizardData>) => dispatch({ type: 'update', patch }), []);
  const next = useCallback(() => dispatch({ type: 'next' }), []);
  const back = useCallback(() => dispatch({ type: 'back' }), []);
  const goTo = useCallback((index: number) => dispatch({ type: 'goTo', index }), []);
  const submit = useCallback(() => dispatch({ type: 'submit' }), []);
  const reset = useCallback(() => dispatch({ type: 'reset' }), []);

  const value = useMemo<WizardContextValue>(
    () => ({
      data: state.data,
      stepIndex: state.stepIndex,
      stepId: STEP_IDS[state.stepIndex],
      maxVisited: state.maxVisited,
      showErrors: state.showErrors,
      submitted: state.submitted,
      update,
      next,
      back,
      goTo,
      submit,
      reset,
    }),
    [state, update, next, back, goTo, submit, reset],
  );

  return <WizardContext.Provider value={value}>{children}</WizardContext.Provider>;
}

export function useWizard(): WizardContextValue {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error('useWizard must be used within <WizardProvider>');
  return ctx;
}
