
/**
 * Canonical agent roles defined in the Compass simulation protocol.
 * These agents drive the stratified proposal mechanism.
 */
export const AGENT_ROLES = [
  { 
    role: "The System", 
    desc: "Baseline Agent. Responsible for maintaining equilibrium and providing the identity baseline. Proposes the 'none' mutation to allow persistence in high-fitness states." 
  },
  { 
    role: "The Preserver", 
    desc: "Stability Agent. Responsible for maintaining structural integrity and protecting the Invariant Kernel. Focuses on Kernel symbols and removing noise." 
  },
  { 
    role: "The Catalyst", 
    desc: "Innovation Agent. Responsible for navigating the symbolic space and optimizing transitions. Uses Swaps to seek higher coherence and semantic resonance." 
  },
  { 
    role: "The Synthesizer", 
    desc: "Integration Agent. Responsible for building complexity and cross-domain bridges. Focuses on Periphery symbols and Combinations." 
  },
  { 
    role: "The Flat Agent", 
    desc: "Generalist Agent. Used in Flat Architecture mode. Explores the state space through balanced stochastic mutations without domain-specific bias." 
  }
];
