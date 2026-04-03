import React from 'react';
import { Anchor, Zap, Workflow, CheckCircle2, Cpu, Activity, Layers } from 'lucide-react';
import { AgentCard } from '../manual/components';
import { TelosParams } from '../types';

interface AgentsTabProps {
  params: TelosParams;
}

export function AgentsTab({ params }: AgentsTabProps) {
  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-32">
      <header className="text-center space-y-6">
        <div className="inline-block px-4 py-1.5 bg-cyan-500 text-ocean-950 text-[10px] font-bold uppercase tracking-[0.3em] rounded-full mb-4 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
          Agent Intelligence
        </div>
        <h2 className="text-6xl font-bold tracking-tighter uppercase glow-text-cyan">The Agent Trinity</h2>
        <p className="text-xl text-white/40 max-w-3xl mx-auto leading-relaxed">
          Defining the roles and strategies of the autonomous intelligences driving the simulation.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {params.architectureMode === 'stratified' ? (
          <>
            <AgentCard 
              icon={<Activity className="w-8 h-8" />}
              name="The System"
              role="Baseline Agent"
              mission="Maintain equilibrium and provide the identity baseline."
              strategy="Proposes the 'none' mutation, allowing the simulation to persist in high-fitness states without forced change."
              color="blue"
            />
            <AgentCard 
              icon={<Anchor className="w-8 h-8" />}
              name="The Preserver"
              role="Stability Agent"
              mission="Maintain structural integrity and protect the Invariant Kernel."
              strategy="Focuses on 'Kernel' symbols. Inserts foundational elements and removes noise that dilutes the core message."
              color="cyan"
            />
            <AgentCard 
              icon={<Zap className="w-8 h-8" />}
              name="The Catalyst"
              role="Innovation Agent"
              mission="Navigate the symbolic space and optimize transitions."
              strategy="Uses 'Swaps' to reorder the sequence, seeking higher coherence and semantic resonance without changing the inventory."
              color="emerald"
            />
            <AgentCard 
              icon={<Workflow className="w-8 h-8" />}
              name="The Synthesizer"
              role="Integration Agent"
              mission="Build complexity and cross-domain bridges."
              strategy="Focuses on 'Periphery' symbols and 'Combinations'. Merges symbols to create higher-order meanings and bridges."
              color="purple"
            />
          </>
        ) : (
          <div className="col-span-full flex justify-center">
            <AgentCard 
              icon={<Layers className="w-8 h-8" />}
              name="The Flat Agent"
              role="Generalist Agent"
              mission="Explore the state space through balanced stochastic mutations."
              strategy="Uses a non-specialized mix of all operations (insert, delete, swap, combine) to find global optima without domain bias."
              color="slate"
            />
          </div>
        )}
      </div>

      <div className="glass-panel p-8 space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-6">
          <Cpu className="w-6 h-6 text-cyan-400" />
          <h3 className="text-xl font-bold uppercase tracking-widest">Agent Interaction Dynamics</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">Consensus Mechanism</h4>
            <p className="text-sm text-white/40 leading-relaxed">
              The simulation operates on a <strong>Stratified Proposal</strong> model. Each agent proposes a change based on its unique mission. The system evaluates these proposals against the <strong>Telic Score</strong> (Objective Fitness).
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-3 text-xs text-white/60">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Proposals are accepted if they improve the overall Telic Score or pass a stochastic temperature check.</span>
              </li>
              <li className="flex items-start gap-3 text-xs text-white/60">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Agents compete for influence over the sequence, creating a dynamic tension between stability and innovation.</span>
              </li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">Persistence Trigger</h4>
            <p className="text-sm text-white/40 leading-relaxed">
              <strong>High Duality Persistence</strong> is a non-linear phase transition triggered by a <strong>Compound Structural Trigger</strong>, requiring simultaneous alignment of six key signals.
            </p>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Persistence Mode</span>
                <span className="text-[10px] font-mono text-cyan-400 uppercase">Compound Trigger</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="text-[8px] text-white/30 uppercase tracking-tighter border-l border-cyan-500/30 pl-2">Kernel Purity &gt; 0.3</div>
                <div className="text-[8px] text-white/30 uppercase tracking-tighter border-l border-cyan-500/30 pl-2">Length &ge; 8</div>
                <div className="text-[8px] text-white/30 uppercase tracking-tighter border-l border-cyan-500/30 pl-2">Duality &gt; {params.threshold}</div>
                <div className="text-[8px] text-white/30 uppercase tracking-tighter border-l border-cyan-500/30 pl-2">Bridge Density &ge; 15%</div>
                <div className="text-[8px] text-white/30 uppercase tracking-tighter border-l border-cyan-500/30 pl-2">Consensus &ge; 50</div>
                <div className="text-[8px] text-white/30 uppercase tracking-tighter border-l border-cyan-500/30 pl-2">Observer Presence</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
