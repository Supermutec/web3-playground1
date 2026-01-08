'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import ImmutableChain from '@/components/widgets/ImmutableChain';
import GasStation from '@/components/widgets/GasStation';
import ZKProofPortal from '@/components/widgets/ZKProofPortal';
import AccountAbstraction from '@/components/widgets/AccountAbstraction';
import VendingMachine from '@/components/widgets/VendingMachine';
import SeedPhraseVault from '@/components/widgets/SeedPhraseVault';
import GlossaryCard from '@/components/GlossaryCard';
import { glossaryTerms } from '@/data/glossaryData';

const TOTAL_WIDGETS = 6;

const progressLabels = [
  { threshold: 0, label: '🌱 Newbie', color: '#64748b' },
  { threshold: 17, label: '📚 Learning', color: '#3b82f6' },
  { threshold: 33, label: '🔍 Explorer', color: '#8b5cf6' },
  { threshold: 50, label: '⚡ Skilled', color: '#ec4899' },
  { threshold: 67, label: '🚀 Advanced', color: '#22d3ee' },
  { threshold: 83, label: '💎 Expert', color: '#22c55e' },
  { threshold: 100, label: '🏆 On-Chain Expert', color: '#fbbf24' },
];

export default function Home() {
  const [completedWidgets, setCompletedWidgets] = useState(new Set());

  const handleInteract = (widgetId) => {
    setCompletedWidgets(prev => new Set([...prev, widgetId]));
  };

  const progress = Math.round((completedWidgets.size / TOTAL_WIDGETS) * 100);

  const currentLabel = useMemo(() => {
    for (let i = progressLabels.length - 1; i >= 0; i--) {
      if (progress >= progressLabels[i].threshold) {
        return progressLabels[i];
      }
    }
    return progressLabels[0];
  }, [progress]);

  return (
    <main>
      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-wrapper">
          <div className="progress-label">Your Journey</div>
          <div className="progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
          <motion.div
            className="progress-status"
            key={currentLabel.label}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ color: currentLabel.color }}
          >
            {currentLabel.label}
          </motion.div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="hero-title">
            <span className="gradient-text">Web3 Playground</span>
          </h1>
          <p className="hero-subtitle">
            Learn blockchain concepts through interactive simulations.
            No wallet needed—just curiosity!
          </p>
          <div className="badge">
            ✨ {completedWidgets.size}/{TOTAL_WIDGETS} Widgets Explored
          </div>
        </motion.div>
      </section>

      {/* Interactive Widgets */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <span className="gradient-text">Interactive Simulations</span>
          </h2>
          <p className="section-subtitle">
            Click, slide, and experiment to understand how blockchain technology really works
          </p>
        </div>
        <div className="widget-grid">
          <ImmutableChain onInteract={handleInteract} />
          <GasStation onInteract={handleInteract} />
          <ZKProofPortal onInteract={handleInteract} />
          <AccountAbstraction onInteract={handleInteract} />
          <VendingMachine onInteract={handleInteract} />
          <SeedPhraseVault onInteract={handleInteract} />
        </div>
      </section>

      {/* Glossary Section */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <span className="gradient-text">The 2026 Dictionary</span>
          </h2>
          <p className="section-subtitle">
            Web3 terms explained with real-world analogies you&apos;ll actually remember
          </p>
        </div>
        <div className="glossary-grid">
          {glossaryTerms.map((item, index) => (
            <GlossaryCard
              key={item.term}
              term={item.term}
              definition={item.definition}
              icon={item.icon}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>Built with 💜 for Web3 beginners • No wallets were harmed in this playground</p>
      </footer>
    </main>
  );
}
