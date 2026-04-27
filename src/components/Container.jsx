export default function Container({ children, className = '' }) {
  return (
    <div
      className={`relative z-10 mx-auto w-full max-w-5xl px-6 sm:px-8 lg:px-12 ${className}`}
    >
      {children}
    </div>
  )
}
