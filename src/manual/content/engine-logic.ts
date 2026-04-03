/**
 * Structural logic summaries for the current engine.
 */
export const STRUCTURAL_LOGIC_SUMMARIES = [
  {
    title: "Candidate Generation",
    desc: "The engine uses a stratified multi-agent proposal system. Three specialized agents (Preserver, Catalyst, Synthesizer) propose modifications to the symbolic sequence based on their respective roles (Kernel focus, Bridge focus, Periphery focus). Alternatively, a flat mode provides simple stochastic proposals."
  },
  {
    title: "Scoring & Evaluation",
    desc: "Scoring is applied via the Unified Equation, which balances Information Weight (rewarding signal), Coherence Weight (rewarding structural fit), and Energy Weight (rewarding viability) against a non-linear Complexity Penalty. The engine also uses a V9 Duality Update Equation to track smoothed state quality over time."
  },
  {
    title: "Kernel & Bridge Dynamics",
    desc: "Kernel pressure is monitored via Kernel Purity; if the sequence contains less than 30% Invariant Kernel symbols, a leakage flag is raised. Bridge events are recognized when adjacent symbols from different domains align with a valid cross-domain bridge in the Codex."
  },
  {
    title: "High Duality Persistence",
    desc: "High duality persistence is a compound structural trigger. It is registered only when six conditions are met simultaneously: 1) Kernel Purity ≥ 0.3, 2) Sequence Length ≥ 8, 3) Duality ≥ Threshold (0.8), 4) Bridge Activation Rate ≥ 15%, 5) Consensus Score ≥ 50, and 6) Presence of at least two Observer symbols (👁️/🧠)."
  }
];

/**
 * Initialization logic details.
 */
export const INITIALIZATION_LOGIC = [
  { label: "Initial Sequence", desc: "A starting array of symbols (Codex entries) that defines the baseline state." },
  { label: "Parameters", desc: "The `TelosParams` object containing weights (α, γ, δ, β) and thresholds." },
  { label: "Architecture Mode", desc: "Selection between `stratified` (multi-agent) or `flat` (stochastic) execution regimes." },
  { label: "Experiment Seed", desc: "A numeric value used to seed the PRNG, ensuring deterministic reproducibility." },
  { label: "Step Limit", desc: "The maximum number of iterations (`simSteps`) allowed for the run." }
];

/**
 * Agent proposal strategies.
 */
export const AGENT_PROPOSAL_STRATEGIES = [
  {
    name: "System",
    focus: "Equilibrium",
    strategy: "Acts as the baseline agent, proposing the 'none' mutation. This allows the simulation to persist in high-fitness states without forced change, serving as the identity baseline."
  },
  {
    name: "Preserver",
    focus: "Invariant Kernel",
    strategy: "Prioritizes the maintenance of Kernel Purity. It proposes insertions of core symbols and deletes non-kernel noise to protect the foundational signal."
  },
  {
    name: "Catalyst",
    focus: "Navigation & Transitions",
    strategy: "Optimizes the sequence structure via Swaps. It seeks higher semantic resonance and coherence by reordering existing symbols without changing the inventory."
  },
  {
    name: "Synthesizer",
    focus: "Periphery & Complexity",
    strategy: "Builds higher-order meaning through Combinations and peripheral insertions. It focuses on cross-domain integration and building semantic bridges."
  },
  {
    name: "Flat Agent",
    focus: "Stochastic Exploration",
    strategy: "Used in Flat Architecture mode. It performs balanced random mutations (insert, delete, swap, combine) without specialized domain focus to find global optima."
  }
];

/**
 * Evaluation weights and factors.
 */
export const EVALUATION_WEIGHTS = [
  { label: "α (Alpha)", desc: "Rewards informational richness and symbolic variety." },
  { label: "γ (Gamma)", desc: "Rewards structural fit and bridge alignment." },
  { label: "δ (Delta)", desc: "Rewards energetic viability and sequence stability." },
  { label: "β (Beta)", desc: "Penalizes excessive symbolic growth to prevent bloat." }
];

export const ENVIRONMENTAL_FACTORS = [
  { label: "Coupling (λ)", desc: "Influences how strongly adjacent symbols affect each other's coherence." },
  { label: "Temperature", desc: "Controls the probability of accepting sub-optimal states to escape local minima." },
  { label: "Noise (ε)", desc: "Introduces stochastic jitter to the scoring process." }
];

/**
 * Acceptance criteria for proposals.
 */
export const ACCEPTANCE_CRITERIA = [
  "Metropolis-Hastings Criterion: Improvements (deltaScore > 0) are always accepted. Regressions are accepted stochastically based on the current simulation temperature.",
  "Temperature-Driven Exploration: Under high temperature, sub-optimal changes are more likely to be accepted to promote exploration and escape local minima.",
  "Meaningful Change: A change is considered meaningful if it results in a net increase in Telic Score or a significant shift in Duality. 'None' proposals are never accepted as state changes.",
  "Accepted-Change Tracking: Every acceptance is logged as an event, incrementing counters for inventory or order changes."
];

/**
 * Structural checks performed by the engine.
 */
export const STRUCTURAL_CHECKS = [
  {
    label: "Kernel Purity",
    desc: "Calculates the percentage of symbols in the sequence that belong to the Invariant Kernel. If purity drops below the current threshold (default 30%), a leakage flag is raised."
  },
  {
    label: "Bridge Activation",
    desc: "Scans the sequence for adjacent symbols from different domains. If a valid bridge exists in the Codex for that pair, a bridge event is emitted and coherence is boosted."
  },
  {
    label: "Leakage Conditions",
    desc: "Monitors for 'symbolic drift' where high-energy symbols overwhelm the stabilizing kernel, potentially leading to run termination."
  }
];

/**
 * Summary logic components.
 */
export const SUMMARY_LOGIC_COMPONENTS = [
  { label: "Terminal Metrics", desc: "Aggregates step-level data into final values for Convergence, Fidelity, and Path Integral." },
  { label: "Run Summaries", desc: "Calculates plateau points, best-score steps, and total iterations run." },
  { label: "Structural Summaries", desc: "Maps the final symbolic sequence to domain density and bridge activation maps." },
  { label: "Event Logs", desc: "Compiles the full trace of all proposals, acceptances, and bridge events into a chronological record." }
];
