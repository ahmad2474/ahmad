import { createCloudOpsDestinations } from "./cloudops-particles";

export const INFRA_NODES = [
  { x: .5, y: .16, label: "PROVISION", detail: "Terraform" },
  { x: .18, y: .5, label: "DEPLOY", detail: "Containers + CI" },
  { x: .82, y: .5, label: "OPERATE", detail: "Traces + boundaries" },
  { x: .5, y: .83, label: "DATA", detail: "AWS services" },
] as const;

function seeded(seed: number) {
  let state = seed;
  return () => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; };
}

/** A sculptural four-point agent sigil; decorative, never identity geometry. */
export function createAgentDestinations(count: number) {
  const points = new Float32Array(count * 3), random = seeded(910);
  for (let i = 0; i < count; i++) {
    let x: number, y: number, z: number;
    const kind = random(), a = random() * Math.PI * 2;
    if (kind < .85) {
      const radius = random() < .28 ? 1 : .3 + .7 * Math.sqrt(random());
      x = .37 * Math.cos(a) ** 3 * radius;
      y = .39 * Math.sin(a) ** 3 * radius;
      z = Math.sin(a * 2) * .11 * Math.sin(radius * Math.PI) + (random() - .5) * .012;
    } else if (kind < .93) {
      const elevation = random() * 2 - 1, r = .035 * Math.sqrt(1 - elevation ** 2);
      x = Math.cos(a) * r; y = Math.sin(a) * r; z = elevation * .035;
    } else {
      x = Math.cos(a) * .42; y = Math.sin(a) * .12;
      z = Math.sin(a) * .26;
    }
    points.set([x, y, z], i * 3);
  }
  return points;
}

export function createInfrastructureDestinations(count: number) {
  const points = new Float32Array(count * 3), random = seeded(1610);
  for (let i = 0; i < count; i++) {
    const kind = random(), a = random() * Math.PI * 2;
    let x: number, y: number, z: number;
    if (kind < .42) {
      const node = INFRA_NODES[Math.floor(random() * INFRA_NODES.length)];
      const elevation = random() * 2 - 1, r = .064 * Math.sqrt(1 - elevation ** 2);
      x = node.x + Math.cos(a) * r; y = node.y + Math.sin(a) * r; z = elevation * .064;
    } else if (kind < .76) {
      const node = INFRA_NODES[Math.floor(random() * INFRA_NODES.length)], t = random();
      x = .5 + (node.x - .5) * t + (random() - .5) * .008;
      y = .5 + (node.y - .5) * t + (random() - .5) * .008;
      z = Math.sin(t * Math.PI) * .045;
    } else {
      const radius = .135 + random() * .02;
      x = .5 + Math.cos(a) * radius; y = .5 + Math.sin(a) * radius * .7; z = Math.sin(a) * radius;
    }
    points.set([x - .5, .5 - y, z], i * 3);
  }
  return points;
}

export const PROJECT_KEYS = ["opspilot", "insightloop", "cloudops", "leadflow"] as const;
export type ProjectKey = (typeof PROJECT_KEYS)[number];
export const isProjectKey = (value: unknown): value is ProjectKey => PROJECT_KEYS.includes(value as ProjectKey);

/** n8n lead workflow: form → check → CRM → Slack, with rejected leads leaving the check. */
export const LEAD_GATE_RADIUS = .125;
export const LEAD_GATE = { x: .44, y: .33 } as const;
export const LEAD_NODES = [
  { name: "form", x: .13, y: .33, r: .075 },
  { name: "crm", x: .83, y: .33, r: .075 },
  { name: "slack", x: .83, y: .76, r: .075 },
  { name: "rejected", x: .44, y: .76, r: .04 },
] as const;
export const LEAD_ROUTES = [
  [.205, .33, .315, .33], [.565, .33, .755, .33], [.83, .405, .83, .685], [.44, .455, .44, .72],
] as const;
export const OPSPILOT_NODES = Array.from({ length: 6 }, (_, i) => {
  const angle = i * Math.PI / 3 - Math.PI / 2;
  return { x: .5 + Math.cos(angle) * .31, y: .5 + Math.sin(angle) * .31 };
});
export function createProjectDestinations(key: ProjectKey, count: number) {
  if (key === "cloudops") return createCloudOpsDestinations(count);
  if (key === "opspilot") {
    const points = new Float32Array(count * 3), random = seeded(1517);
    for (let i = 0; i < count; i++) {
      const kind = random(), a = random() * Math.PI * 2;
      let x: number, y: number, z: number;
      if (kind < .4) {
        const elevation = random() * 2 - 1, r = .1 * Math.sqrt(1 - elevation ** 2);
        x = .5 + Math.cos(a) * r; y = .5 + Math.sin(a) * r; z = elevation * .1;
      } else if (kind < .7) {
        const node = OPSPILOT_NODES[Math.floor(random() * OPSPILOT_NODES.length)], r = .035;
        x = node.x + Math.cos(a) * r; y = node.y + Math.sin(a) * r; z = (random() - .5) * .05;
      } else if (kind < .88) {
        const r = random() < .5 ? .31 : .39;
        x = .5 + Math.cos(a) * r; y = .5 + Math.sin(a) * r; z = Math.sin(a) * .025;
      } else {
        const node = OPSPILOT_NODES[Math.floor(random() * OPSPILOT_NODES.length)], t = random();
        x = .5 + (node.x - .5) * t; y = .5 + (node.y - .5) * t; z = (random() - .5) * .01;
      }
      points.set([x - .5, .5 - y, z], i * 3);
    }
    return points;
  }
  if (key === "leadflow") {
    const points = new Float32Array(count * 3), random = seeded(418);
    for (let i = 0; i < count; i++) {
      const kind = random(), a = random() * Math.PI * 2;
      let x: number, y: number, z: number;
      if (kind < .34) {
        const side = Math.floor(random() * 4), t = random(), scale = random() < .6 ? 1 : .6;
        const corner = (n: number) => [Math.sin(n * Math.PI / 2), -Math.cos(n * Math.PI / 2)];
        const [x1, y1] = corner(side), [x2, y2] = corner(side + 1), r = LEAD_GATE_RADIUS * scale;
        x = LEAD_GATE.x + (x1 + (x2 - x1) * t) * r; y = LEAD_GATE.y + (y1 + (y2 - y1) * t) * r; z = (1 - scale) * .12 + (random() - .5) * .02;
      } else if (kind < .78) {
        const pick = random(), node = LEAD_NODES[pick < .3 ? 0 : pick < .6 ? 1 : pick < .9 ? 2 : 3], elevation = random() * 2 - 1;
        const r = node.r * Math.sqrt(1 - elevation ** 2);
        x = node.x + Math.cos(a) * r; y = node.y + Math.sin(a) * r; z = elevation * node.r;
      } else {
        const [x1, y1, x2, y2] = LEAD_ROUTES[Math.floor(random() * LEAD_ROUTES.length)], t = random();
        x = x1 + (x2 - x1) * t + (random() - .5) * .008; y = y1 + (y2 - y1) * t + (random() - .5) * .008; z = Math.sin(t * Math.PI) * .03;
      }
      points.set([x - .5, .5 - y, z], i * 3);
    }
    return points;
  }
  const points = new Float32Array(count * 3), random = seeded(280);
  for (let i = 0; i < count; i++) {
    // A closed ribbon: query and observation return into the same agent loop.
    const a = random() * Math.PI * 2, width = (random() - .5) * .07;
    const x = .33 * Math.sin(a) + width * Math.cos(a);
    const y = .22 * Math.sin(a * 2) + width * Math.sin(a);
    const z = .12 * Math.cos(a) + width * Math.sin(a * 2);
    points.set([x, y, z], i * 3);
  }
  return points;
}
