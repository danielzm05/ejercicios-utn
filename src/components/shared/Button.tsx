import { ButtonHTMLAttributes } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean
}

export function Button({ type, formAction, children, className} :ButtonProps) {
  return (
    <button type={type} formAction={formAction} className={`bg-primary shadow-bs1 border-2 border-t-white/30 border-l-white/30 border-r-black/30 border-b-black/30  text-t1 font-font1 text-2xl cursor-pointer py-1 px-5 rounded-sm hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-10 ${className}`}>
      {children}
    </button>
  )
}

