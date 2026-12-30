import { useState } from 'react'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate({ name, email, address }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Name is required.'
  if (!email.trim()) errors.email = 'Email is required.'
  else if (!EMAIL_REGEX.test(email.trim())) errors.email = 'Enter a valid email address.'
  if (!address.trim()) errors.address = 'Address is required.'
  return errors
}

export default function CheckoutForm({ onSuccess }) {
  const [values, setValues] = useState({ name: '', email: '', address: '' })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length === 0) onSuccess(values)
  }

  const field = (name, label, props) => {
    const Tag = name === 'address' ? 'textarea' : 'input'
    return (
      <div className="field">
        <label htmlFor={name}>{label}</label>
        <Tag id={name} name={name} className="input" value={values[name]} onChange={handleChange}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${name}-error` : undefined} {...props} />
        {errors[name] && <p id={`${name}-error`} className="error">{errors[name]}</p>}
      </div>
    )
  }

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      {field('name', 'Full name', { autoComplete: 'name' })}
      {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
      {field('address', 'Address', { rows: 3, autoComplete: 'street-address' })}
      <button type="submit" className="btn">Place order</button>
    </form>
  )
}
