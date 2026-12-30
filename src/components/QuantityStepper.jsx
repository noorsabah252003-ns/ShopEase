import { MAX_QTY } from '../utils/format.js'

export default function QuantityStepper({ value, onChange, label = 'Quantity' }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1}
        aria-label="Decrease quantity">−</button>
      <output>{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY}
        aria-label="Increase quantity">+</button>
    </div>
  )
}
