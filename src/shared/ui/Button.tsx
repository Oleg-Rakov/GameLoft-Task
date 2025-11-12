import { ButtonHTMLAttributes } from 'react'

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = '', type = 'button', ...rest } = props
  return (
    <button
      type={type}
      className={
        'inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium ' +
        'bg-gray-900 text-white hover:bg-gray-800 focus:outline-none focus-visible:ring-2 ' +
        'transition focus-visible:ring-gray-900 focus-visible:ring-offset-2 ' +
        className
      }
      {...rest}
    />
  )
}
