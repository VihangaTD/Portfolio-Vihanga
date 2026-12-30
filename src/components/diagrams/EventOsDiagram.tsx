import { Canvas, Node, Wire, colors } from './primitives'

const modules = ['Planning', 'Ticketing', 'Workforce', 'Procurement', 'Finance', '45+ in total']

export function EventOsDiagram() {
  return (
    <Canvas>
      <Wire d="M210 104V150" />
      <Wire d="M590 104V150" dashed />
      <Wire d="M290 370V410" />
      <Wire d="M610 370V410" dashed />

      <Node x={60} y={38} width={300} height={66} title="Next.js applications" detail="Session, passkey, TOTP" />
      <Node x={440} y={38} width={300} height={66} title="Gate check-in" detail="Offline, signed snapshots" />

      <rect x="60" y="150" width="680" height="220" fill={colors.ink} stroke={colors.paper} strokeOpacity="0.75" strokeWidth="1.5" />
      <text x="82" y="186" fill={colors.paper} className="diagram-title">
        Spring Boot modular monolith
      </text>
      <text x="718" y="186" fill={colors.mute} className="diagram-detail" textAnchor="end">
        Boundaries checked in tests
      </text>
      {modules.map((name, index) => (
        <Node
          key={name}
          x={82 + (index % 3) * 216}
          y={208 + Math.floor(index / 3) * 72}
          width={204}
          height={58}
          title={name}
          accent={name === 'Ticketing'}
        />
      ))}

      <Node x={60} y={410} width={400} height={66} title="PostgreSQL" detail="Row-level security per tenant" />
      <Node x={480} y={410} width={260} height={66} title="Other apps" detail="OAuth2, signed webhooks" />
    </Canvas>
  )
}
