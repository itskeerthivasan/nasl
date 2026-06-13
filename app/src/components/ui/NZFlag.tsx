interface NZFlagProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZES = {
  sm: { width: 20, height: 15 },
  md: { width: 28, height: 21 },
  lg: { width: 40, height: 30 },
}

export function NZFlag({ size = 'md', className = '' }: NZFlagProps) {
  const { width, height } = SIZES[size]
  return (
    <img
      src="/images/nz-flag.png"
      alt="New Zealand"
      width={width}
      height={height}
      className={`inline-block rounded-[2px] object-cover shadow-sm ${className}`}
    />
  )
}
