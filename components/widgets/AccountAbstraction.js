'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const friends = [
    { id: 1, name: 'Alice', emoji: '👩' },
    { id: 2, name: 'Bob', emoji: '👨' },
    { id: 3, name: 'Carol', emoji: '👩‍🦰' },
];

export default function AccountAbstraction({ onInteract }) {
    const [stage, setStage] = useState('normal'); // normal, lost, recovering, recovered
    const [activeFriends, setActiveFriends] = useState([]);

    const loseKey = () => {
        setStage('lost');
        if (onInteract) onInteract('account-abstraction');
    };

    const startRecovery = () => {
        setStage('recovering');

        // Animate friends approving one by one
        friends.forEach((friend, index) => {
            setTimeout(() => {
                setActiveFriends(prev => [...prev, friend.id]);
            }, (index + 1) * 800);
        });

        // Complete recovery after all friends approve
        setTimeout(() => {
            setStage('recovered');
        }, friends.length * 800 + 500);
    };

    const reset = () => {
        setStage('normal');
        setActiveFriends([]);
    };

    return (
        <motion.div
            className="glass-card widget-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
        >
            <div className="widget-title">
                <span>📱</span> Account Abstraction Smart Card
            </div>
            <div className="widget-subtitle">
                See how smart wallets enable social recovery without seed phrases
            </div>

            {/* Wallet Card */}
            <motion.div
                style={{
                    background: stage === 'lost'
                        ? 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(249, 115, 22, 0.2))'
                        : stage === 'recovered'
                            ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(34, 211, 238, 0.2))'
                            : 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2))',
                    border: `2px solid ${stage === 'lost' ? 'var(--accent-red)' :
                            stage === 'recovered' ? 'var(--accent-green)' :
                                'var(--accent-purple)'
                        }`,
                    borderRadius: 'var(--border-radius)',
                    padding: '24px',
                    marginTop: '16px',
                    position: 'relative',
                    overflow: 'hidden',
                }}
                animate={stage === 'lost' ? { x: [-2, 2, -2, 2, 0] } : {}}
                transition={{ duration: 0.3 }}
            >
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '20px',
                }}>
                    <div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Smart Wallet</div>
                        <div style={{ fontSize: '18px', fontWeight: '700', marginTop: '4px' }}>
                            0x1234...abcd
                        </div>
                    </div>
                    <motion.div
                        animate={stage === 'lost' ? { rotate: [0, 10, -10, 0] } : {}}
                        transition={{ repeat: stage === 'lost' ? Infinity : 0, duration: 0.5 }}
                        style={{ fontSize: '32px' }}
                    >
                        {stage === 'lost' ? '🔒' : stage === 'recovered' ? '🔓' : '💳'}
                    </motion.div>
                </div>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px',
                    background: 'rgba(0,0,0,0.2)',
                    borderRadius: 'var(--border-radius-sm)',
                }}>
                    <div style={{ fontSize: '24px' }}>
                        {stage === 'normal' && '🔑'}
                        {stage === 'lost' && '❌'}
                        {stage === 'recovering' && '⏳'}
                        {stage === 'recovered' && '✅'}
                    </div>
                    <div>
                        <div style={{ fontSize: '13px', fontWeight: '600' }}>
                            {stage === 'normal' && 'Private Key: Active'}
                            {stage === 'lost' && 'Private Key: LOST!'}
                            {stage === 'recovering' && 'Recovering via Friends...'}
                            {stage === 'recovered' && 'Wallet Recovered!'}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                            {stage === 'normal' && 'Your wallet is secure'}
                            {stage === 'lost' && 'Traditional wallet = funds gone forever'}
                            {stage === 'recovering' && 'Social recovery in progress'}
                            {stage === 'recovered' && 'No seed phrase needed!'}
                        </div>
                    </div>
                </div>

                {/* Recovery Status Overlay */}
                <AnimatePresence>
                    {(stage === 'recovering' || stage === 'recovered') && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            style={{
                                marginTop: '20px',
                                padding: '16px',
                                background: 'rgba(0,0,0,0.3)',
                                borderRadius: 'var(--border-radius-sm)',
                            }}
                        >
                            <div style={{
                                fontSize: '12px',
                                color: 'var(--text-muted)',
                                marginBottom: '12px',
                                textAlign: 'center'
                            }}>
                                👥 Trusted Recovery Friends
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                gap: '20px',
                            }}>
                                {friends.map((friend) => {
                                    const isActive = activeFriends.includes(friend.id);
                                    return (
                                        <motion.div
                                            key={friend.id}
                                            initial={{ scale: 0.8, opacity: 0.5 }}
                                            animate={{
                                                scale: isActive ? 1 : 0.8,
                                                opacity: isActive ? 1 : 0.5,
                                            }}
                                            style={{
                                                textAlign: 'center',
                                            }}
                                        >
                                            <motion.div
                                                animate={isActive ? {
                                                    boxShadow: ['0 0 0px var(--accent-green)', '0 0 20px var(--accent-green)', '0 0 0px var(--accent-green)']
                                                } : {}}
                                                transition={{ duration: 0.5, repeat: isActive ? 2 : 0 }}
                                                style={{
                                                    width: '50px',
                                                    height: '50px',
                                                    borderRadius: '50%',
                                                    background: isActive
                                                        ? 'linear-gradient(135deg, var(--accent-green), var(--accent-cyan))'
                                                        : 'rgba(255,255,255,0.1)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '24px',
                                                    border: `2px solid ${isActive ? 'var(--accent-green)' : 'transparent'}`,
                                                }}
                                            >
                                                {friend.emoji}
                                            </motion.div>
                                            <div style={{
                                                fontSize: '11px',
                                                marginTop: '6px',
                                                color: isActive ? 'var(--accent-green)' : 'var(--text-muted)'
                                            }}>
                                                {friend.name}
                                                {isActive && ' ✓'}
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                            {stage === 'recovered' && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    style={{
                                        textAlign: 'center',
                                        marginTop: '12px',
                                        fontSize: '11px',
                                        color: 'var(--accent-green)',
                                    }}
                                >
                                    ✨ 3/3 friends approved - Wallet unlocked!
                                </motion.div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Controls */}
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
                {stage === 'normal' && (
                    <motion.button
                        className="btn btn-secondary"
                        onClick={loseKey}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ borderColor: 'var(--accent-red)', color: 'var(--accent-red)' }}
                    >
                        😱 Simulate Losing Key
                    </motion.button>
                )}
                {stage === 'lost' && (
                    <motion.button
                        className="btn btn-primary"
                        onClick={startRecovery}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        👥 Recover via Social Friends
                    </motion.button>
                )}
                {stage === 'recovered' && (
                    <motion.button
                        className="btn btn-secondary"
                        onClick={reset}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        🔄 Reset Demo
                    </motion.button>
                )}
            </div>

            <AnimatePresence>
                {stage === 'recovered' && (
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
                        💡 <strong>Account Abstraction</strong> turns wallets into programmable smart contracts.
                        With social recovery, trusted friends can help you regain access—no seed phrase needed!
                        This is the future of user-friendly Web3.
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
