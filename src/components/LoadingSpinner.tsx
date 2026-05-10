interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
}

export function LoadingSpinner({ size = 'md' }: LoadingSpinnerProps) {
  const sizeMap = { sm: '20px', md: '32px', lg: '48px' }
  const s = sizeMap[size]

  return (
    <div className="spinner" style={{ width: s, height: s }}>
      <div className="spinner-ring" style={{ width: s, height: s }}></div>
    </div>
  )
}