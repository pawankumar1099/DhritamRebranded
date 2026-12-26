export type CapabilityStatus =
  | "available"
  | "under-validation"
  | "in-development"
  | "future-research";

export const CAPABILITY_LABELS: Record<CapabilityStatus, string> = {
  available: "Available in prototype",
  "under-validation": "Under validation",
  "in-development": "In development",
  "future-research": "Future research",
};

export interface SignalChannel {
  id: string;
  name: string;
  status: CapabilityStatus;
  kind: "Direct physical sensing" | "Derived metric";
  unit: string;
  summary: string;
  limitation: string;
}

export interface AnatomyComponent {
  id: string;
  name: string;
  zone: string;
  inPrototype: boolean;
  status: CapabilityStatus;
  summary: string;
}

export interface AppScreenTab {
  id: string;
  label: string;
  title: string;
  description: string;
  telemetryRows: { key: string; value: string; note?: string }[];
}
