import { FC } from "react"

interface CLIProxySVGProps {
  className?: string
  width?: number
  height?: number
}

export const CLIProxySVG: FC<CLIProxySVGProps> = ({
  className,
  width = 24,
  height = 24
}) => {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        width="24"
        height="24"
        rx="4"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path
        d="M8 8L12 12L8 16M13 16H17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
