import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useReducer } from 'react'
import {
  LuCalculator,
  LuCircleAlert,
  LuDelete,
  LuKeyboard,
} from 'react-icons/lu'

export const Route = createFileRoute('/app/calc')({
  component: RouteComponent,
})

type Operator = '+' | '−' | '×' | '÷'

type CalculatorState = {
  display: string
  accumulator: number | null
  operator: Operator | null
  replaceDisplay: boolean
  error: string | null
}

type CalculatorAction =
  | { type: 'digit'; value: string }
  | { type: 'decimal' }
  | { type: 'operator'; value: Operator }
  | { type: 'equals' }
  | { type: 'clear' }
  | { type: 'backspace' }
  | { type: 'toggle-sign' }
  | { type: 'percent' }

const initialState: CalculatorState = {
  display: '0',
  accumulator: null,
  operator: null,
  replaceDisplay: false,
  error: null,
}

function calculate(left: number, right: number, operator: Operator) {
  switch (operator) {
    case '+':
      return left + right
    case '−':
      return left - right
    case '×':
      return left * right
    case '÷':
      return right === 0 ? null : left / right
  }
}

function formatResult(value: number) {
  const rounded = Math.round((value + Number.EPSILON) * 1e10) / 1e10
  return String(Object.is(rounded, -0) ? 0 : rounded)
}

function reducer(
  state: CalculatorState,
  action: CalculatorAction,
): CalculatorState {
  if (action.type === 'clear') return initialState

  if (action.type === 'digit') {
    if (state.error) {
      return { ...initialState, display: action.value }
    }
    if (!state.replaceDisplay && state.display.replace('-', '').length >= 14) {
      return state
    }
    return {
      ...state,
      display:
        state.replaceDisplay || state.display === '0'
          ? action.value
          : `${state.display}${action.value}`,
      replaceDisplay: false,
    }
  }

  if (action.type === 'decimal') {
    if (state.error) {
      return { ...initialState, display: '0.' }
    }
    if (state.replaceDisplay) {
      return { ...state, display: '0.', replaceDisplay: false }
    }
    if (state.display.includes('.')) return state
    return { ...state, display: `${state.display}.` }
  }

  if (action.type === 'operator') {
    if (state.error) return state
    const currentValue = Number(state.display)
    if (state.operator && state.accumulator !== null && !state.replaceDisplay) {
      const intermediate = calculate(
        state.accumulator,
        currentValue,
        state.operator,
      )
      if (intermediate === null) {
        return {
          ...initialState,
          display: '0',
          error: 'Cannot divide by zero.',
        }
      }
      const display = formatResult(intermediate)
      return {
        ...state,
        display,
        accumulator: intermediate,
        operator: action.value,
        replaceDisplay: true,
      }
    }
    return {
      ...state,
      accumulator: currentValue,
      operator: action.value,
      replaceDisplay: true,
    }
  }

  if (action.type === 'equals') {
    if (
      !state.operator ||
      state.accumulator === null ||
      state.replaceDisplay ||
      state.error
    ) {
      return state
    }
    const value = calculate(
      state.accumulator,
      Number(state.display),
      state.operator,
    )
    if (value === null) {
      return {
        ...initialState,
        display: '0',
        error: 'Cannot divide by zero.',
      }
    }
    return {
      ...initialState,
      display: formatResult(value),
    }
  }

  if (action.type === 'backspace') {
    if (state.error) return initialState
    if (state.replaceDisplay) return state
    const shortened = state.display.slice(0, -1)
    return {
      ...state,
      display: shortened === '' || shortened === '-' ? '0' : shortened,
    }
  }

  if (action.type === 'toggle-sign') {
    if (state.error || Number(state.display) === 0) return state
    return {
      ...state,
      display: state.display.startsWith('-')
        ? state.display.slice(1)
        : `-${state.display}`,
      replaceDisplay: false,
    }
  }

  if (state.error) return state
  return {
    ...state,
    display: formatResult(Number(state.display) / 100),
    replaceDisplay: false,
  }
}

const calculatorButtons: {
  label: string
  action: CalculatorAction
  className?: string
  ariaLabel?: string
}[] = [
  {
    label: 'AC',
    action: { type: 'clear' },
    className: 'btn-error btn-outline',
  },
  { label: '±', action: { type: 'toggle-sign' }, className: 'btn-ghost' },
  { label: '%', action: { type: 'percent' }, className: 'btn-ghost' },
  {
    label: '÷',
    action: { type: 'operator', value: '÷' },
    className: 'btn-secondary',
  },
  { label: '7', action: { type: 'digit', value: '7' } },
  { label: '8', action: { type: 'digit', value: '8' } },
  { label: '9', action: { type: 'digit', value: '9' } },
  {
    label: '×',
    action: { type: 'operator', value: '×' },
    className: 'btn-secondary',
  },
  { label: '4', action: { type: 'digit', value: '4' } },
  { label: '5', action: { type: 'digit', value: '5' } },
  { label: '6', action: { type: 'digit', value: '6' } },
  {
    label: '−',
    action: { type: 'operator', value: '−' },
    className: 'btn-secondary',
  },
  { label: '1', action: { type: 'digit', value: '1' } },
  { label: '2', action: { type: 'digit', value: '2' } },
  { label: '3', action: { type: 'digit', value: '3' } },
  {
    label: '+',
    action: { type: 'operator', value: '+' },
    className: 'btn-secondary',
  },
  {
    label: '0',
    action: { type: 'digit', value: '0' },
    className: 'col-span-2',
  },
  { label: '.', action: { type: 'decimal' } },
  { label: '=', action: { type: 'equals' }, className: 'btn-primary' },
]

function RouteComponent() {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName))
      ) {
        return
      }

      if (/^\d$/.test(event.key)) {
        event.preventDefault()
        dispatch({ type: 'digit', value: event.key })
        return
      }
      if (event.key === '.') {
        event.preventDefault()
        dispatch({ type: 'decimal' })
        return
      }
      if (event.key === 'Enter' || event.key === '=') {
        event.preventDefault()
        dispatch({ type: 'equals' })
        return
      }
      if (event.key === 'Escape') {
        dispatch({ type: 'clear' })
        return
      }
      if (event.key === 'Backspace') {
        dispatch({ type: 'backspace' })
        return
      }
      const operators: Record<string, Operator> = {
        '+': '+',
        '-': '−',
        '*': '×',
        '/': '÷',
      }
      const operator = operators[event.key]
      if (operator) {
        event.preventDefault()
        dispatch({ type: 'operator', value: operator })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const activeOperation = state.operator
    ? `${state.accumulator} ${state.operator}`
    : 'Basic calculator'

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-content">
          <LuCalculator aria-hidden="true" className="size-6" />
        </div>
        <div>
          <p className="text-sm text-base-content/60">Everyday tools</p>
          <h1 className="text-2xl font-bold tracking-tight">Calculator</h1>
        </div>
      </div>

      <div className="mx-auto max-w-sm">
        <section
          aria-label="Calculator"
          className="card border border-base-300 bg-base-100 shadow-xl"
        >
          <div className="card-body gap-4 p-4 sm:p-6">
            <div className="rounded-2xl bg-base-200 p-5 text-right">
              <p className="mb-2 h-5 truncate text-xs text-base-content/50">
                {activeOperation}
              </p>
              <output
                aria-live="polite"
                aria-label="Calculator display"
                className="block min-h-12 overflow-hidden text-4xl font-semibold tabular-nums tracking-tight"
              >
                {state.display}
              </output>
              {state.error && (
                <p className="mt-2 flex items-center justify-end gap-1 text-xs text-error">
                  <LuCircleAlert aria-hidden="true" />
                  {state.error}
                </p>
              )}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {calculatorButtons.map((button) => (
                <button
                  aria-label={button.ariaLabel ?? button.label}
                  className={`btn h-14 text-lg ${button.className ?? ''}`}
                  key={button.label}
                  onClick={() => dispatch(button.action)}
                  type="button"
                >
                  {button.label === 'AC'
                    ? 'AC'
                    : button.label === '±'
                      ? '±'
                      : button.label}
                </button>
              ))}
              <button
                aria-label="Backspace"
                className="btn btn-ghost col-span-4"
                onClick={() => dispatch({ type: 'backspace' })}
                type="button"
              >
                <LuDelete aria-hidden="true" />
                Backspace
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-base-content/50">
              <LuKeyboard aria-hidden="true" />
              Keyboard supported · Enter to calculate · Esc to clear
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
