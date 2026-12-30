import { Link } from 'react-router-dom'

export default function NotFound({ message = "The page you're looking for doesn't exist." }) {
  return (
    <div className="center">
      <h1>404</h1>
      <p>{message}</p>
      <Link to="/" className="btn">Back to home</Link>
    </div>
  )
}
