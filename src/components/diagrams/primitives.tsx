import type { ReactNode } from 'react'

export const colors = {
  ink: '#0b0b0e',
  panel: '#17171d',
  line: '#3a3a45',
  mute: '#a0a0aa',
  paper: '#f4f3ef',
  crimson: '#c72b3d',
} as const

export function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="size-full bg-panel"
      fontFamily="var(--font-sans)"
    >
      {children}
    </svg>
  )
}

interface NodeProps {
  x: number
  y: number
  width: number
  height: number
  title: string
  detail?: string
  accent?: boolean
}

export function Node({ x, y, width, height, title, detail, accent = false }: NodeProps) {
  const center = x + width / 2
  return (
    <g textAnchor="middle">
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={accent ? colors.crimson : colors.panel}
        stroke={accent ? colors.crimson : colors.line}
        strokeWidth="1.5"
      />
      <text
        x={center}
        y={y + height / 2 + (detail ? -3 : 7)}
        className={`diagram-title ${detail ? 'has-detail' : ''}`}
        fill={colors.paper}
      >
        {title}
      </text>
      {detail && (
        <text
          x={center}
          y={y + height / 2 + 22}
          fill={accent ? colors.paper : colors.mute}
          className="diagram-detail"
        >
          {detail}
        </text>
      )}
    </g>
  )
}

export function Wire({ d, dashed = false }: { d: string; dashed?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={dashed ? colors.mute : colors.paper}
      strokeOpacity={dashed ? 0.6 : 0.75}
      strokeWidth="1.5"
      strokeDasharray={dashed ? '5 6' : undefined}
    />
  )
}
