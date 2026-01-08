'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const mathEquations = [
    'π × e^(iθ) = ?',
    '∑(n=1→∞) 1/n²',
    '∫₀^∞ e^(-x²) dx',
    'H(f) = -Σ p(x)log p(x)',
    'zk = g^r mod p',
    'C(m) = E(m,r)',
];

export default function ZKProofPortal({ onInteract }) {
    const [stage, setStage] = useState('initial'); // initial, proving, verified
    const [showEquations, setShowEquations] = useState(false);
    const secretColor = 'Blue';

    const startProof = () => {
        setStage('proving');
        setShowEquations(true);
        if (onInteract) onInteract('zk-proof');

        setTimeout(() => {
            setShowEquations(false);
            setStage('verified');
        }, 3000);
    };

    const reset = () => {
        setStage('initial');
        setShowEquations(false);
    };

    return (
        <motion.div
            className="glass-card widget-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div className="widget-title">
                <span>🎭</span> ZK-Proof Magic Portal
            </div>
            <div className="widget-subtitle">
                Prove you know the secret color without revealing it
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 80px 1fr',
                gap: '16px',
                alignItems: 'center',
                marginTop: '20px',
            }}>
                {/* Secret Vault */}
                <motion.div
                    style={{
                        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))',
                        border: '2px solid var(--accent-blue)',
                        borderRadius: 'var(--border-radius)',
                        padding: '24px',
                        textAlign: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                    }}
                    animate={stage === 'proving' ? {
                        boxShadow: ['0 0 10px rgba(59, 130, 246, 0.3)', '0 0 40px rgba(59, 130, 246, 0.8)', '0 0 10px rgba(59, 130, 246, 0.3)']
                    } : {}}
                    transition={{ duration: 0.5, repeat: stage === 'proving' ? Infinity : 0 }}
                >
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>🔐</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>
                        Your Secret Vault
                    </div>
                    <div style={{
                        marginTop: '12px',
                        padding: '8px 16px',
                        background: stage === 'initial' ? 'var(--accent-blue)' : 'rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        fontSize: '13px',
                        fontWeight: '600',
                    }}>
                        {stage === 'initial' ? (
                            <>Color: <span style={{ color: '#60a5fa' }}>🔵 {secretColor}</span></>
                        ) : (
                            <span style={{ color: 'var(--text-muted)' }}>🔒 Hidden</span>
                        )}
                    </div>
                    <div style={{
                        marginTop: '8px',
                        fontSize: '11px',
                        color: 'var(--text-muted)'
                    }}>
                        (Only YOU can see this)
                    </div>
                </motion.div>

                {/* Portal / Proof Arrow */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                }}>
                    <AnimatePresence>
                        {showEquations && mathEquations.map((eq, index) => (
                            <motion.div
                                key={eq}
                                initial={{ x: -100, opacity: 0, y: 0 }}
                                animate={{ x: 100, opacity: [0, 1, 1, 0], y: (index - 2.5) * 20 }}
                                exit={{ x: 200, opacity: 0 }}
                                transition={{
                                    duration: 1.5,
                                    delay: index * 0.3,
                                    ease: 'easeOut'
                                }}
                                style={{
                                    position: 'absolute',
                                    left: '50%',
                                    fontSize: '12px',
                                    fontFamily: 'monospace',
                                    color: 'var(--accent-cyan)',
                                    whiteSpace: 'nowrap',
                                    textShadow: '0 0 10px var(--accent-cyan)',
                                }}
                            >
                                {eq}
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    <motion.div
                        animate={stage === 'proving' ? { rotate: 360 } : {}}
                        transition={{ duration: 2, repeat: stage === 'proving' ? Infinity : 0, ease: 'linear' }}
                        style={{ fontSize: '24px' }}
                    >
                        ✨
                    </motion.div>
                    <div style={{
                        fontSize: '11px',
                        color: 'var(--text-muted)',
                        textAlign: 'center',
                    }}>
                        ZK<br />Magic
                    </div>
                </div>

                {/* Verifier */}
                <motion.div
                    style={{
                        background: stage === 'verified'
                            ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(34, 211, 238, 0.2))'
                            : 'linear-gradient(135deg, rgba(100, 116, 139, 0.1), rgba(71, 85, 105, 0.1))',
                        border: `2px solid ${stage === 'verified' ? 'var(--accent-green)' : 'var(--text-muted)'}`,
                        borderRadius: 'var(--border-radius)',
                        padding: '24px',
                        textAlign: 'center',
                    }}
                    animate={stage === 'verified' ? { scale: [1, 1.02, 1] } : {}}
                    transition={{ duration: 0.5 }}
                >
                    <div style={{ fontSize: '32px', marginBottom: '8px' }}>👤</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>
                        The Verifier
                    </div>
                    <motion.div
                        style={{
                            marginTop: '12px',
                            padding: '8px 12px',
                            background: stage === 'verified' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255,255,255,0.05)',
                            borderRadius: '8px',
                            fontSize: '12px',
                            minHeight: '60px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        {stage === 'initial' && (
                            <span style={{ color: 'var(--text-muted)' }}>Waiting for proof...</span>
                        )}
                        {stage === 'proving' && (
                            <motion.span
                                animate={{ opacity: [1, 0.5, 1] }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                                style={{ color: 'var(--accent-cyan)' }}
                            >
                                🔍 Analyzing proof...
                            </motion.span>
                        )}
                        {stage === 'verified' && (
                            <span style={{ color: 'var(--accent-green)' }}>
                                ✅ &ldquo;I believe you know the color, but I still haven&apos;t seen it!&rdquo;
                            </span>
                        )}
                    </motion.div>
                </motion.div>
            </div>

            {/* Controls */}
            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
                {stage === 'initial' && (
                    <motion.button
                        className="btn btn-primary"
                        onClick={startProof}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🪄 Send ZK-Proof
                    </motion.button>
                )}
                {stage === 'verified' && (
                    <motion.button
                        className="btn btn-secondary"
                        onClick={reset}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🔄 Try Again
                    </motion.button>
                )}
            </div>

            <AnimatePresence>
                {stage === 'verified' && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                            marginTop: '16px',
                            padding: '12px',
                            background: 'rgba(34, 197, 94, 0.1)',
                            border: '1px solid var(--accent-green)',
                            borderRadius: 'var(--border-radius-sm)',
                            fontSize: '12px',
                            color: 'var(--text-secondary)',
                        }}
                    >
                        💡 <strong>Zero-Knowledge Proofs</strong> let you prove knowledge of a secret (like a password or identity)
                        without revealing the secret itself. It&apos;s like proving you&apos;re over 21 without showing your birthdate!
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
