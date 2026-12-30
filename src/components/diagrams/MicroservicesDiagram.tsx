import { Canvas, Node, Wire, colors } from './primitives'

export function MicroservicesDiagram() {
  return (
    <Canvas>
      <Wire d="M400 104V130H200V170" />
      <Wire d="M400 104V130H600V170" />
      <Wire d="M320 205H480" />
      <Wire d="M200 240V300" />
      <Wire d="M600 240V300" />
      <Wire d="M100 240V385M100 385V410" dashed />
      <Wire d="M700 240V385M100 385H700M400 385V410M660 385V410" dashed />

      <Node x={270} y={34} width={260} height={70} title="API gateway" detail="Single entry point" accent />
      <Node x={80} y={170} width={240} height={70} title="Employee service" />
      <Node x={480} y={170} width={240} height={70} title="Department service" />
      <text x="400" y="194" textAnchor="middle" fill={colors.mute} className="diagram-detail">
        OpenFeign
      </text>
      <Node x={140} y={300} width={120} height={50} title="MySQL" />
      <Node x={540} y={300} width={120} height={50} title="MySQL" />
      <Node x={60} y={410} width={210} height={58} title="Eureka registry" />
      <Node x={295} y={410} width={210} height={58} title="Config server" />
      <Node x={530} y={410} width={210} height={58} title="RabbitMQ" />
    </Canvas>
  )
}
