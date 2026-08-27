export type CircuitNodeId = string;
export type CircuitComponentId = string;

export interface CircuitNode {
  readonly id: CircuitNodeId;
  readonly label?: string;
  readonly isGround: boolean;
}

interface BaseCircuitComponent {
  readonly id: CircuitComponentId;
}

export interface Resistor extends BaseCircuitComponent {
  readonly type: 'resistor';
  readonly nodeAId: CircuitNodeId;
  readonly nodeBId: CircuitNodeId;
  readonly resistanceOhms: number;
}

export interface Capacitor extends BaseCircuitComponent {
  readonly type: 'capacitor';
  readonly nodeAId: CircuitNodeId;
  readonly nodeBId: CircuitNodeId;
  readonly capacitanceFarads: number;
}

export interface VoltageSource extends BaseCircuitComponent {
  readonly type: 'voltageSource';
  readonly positiveNodeId: CircuitNodeId;
  readonly negativeNodeId: CircuitNodeId;
  readonly voltageVolts: number;
}

export type CircuitComponent = Resistor | Capacitor | VoltageSource;

export interface CircuitDefinition {
  readonly id: string;
  readonly name: string;
  readonly nodes: readonly CircuitNode[];
  readonly components: readonly CircuitComponent[];
}