import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-7xl font-bold text-gray-900">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-gray-600">The page you’re looking for doesn’t exist or was moved.</p>
      <div className="mt-6">
        <Link
          to="/"
          className="inline-flex items-center rounded-xl bg-gray-900 px-4 py-2 text-white"
        >
          Go to catalog
        </Link>
      </div>
    </main>
  )
}
