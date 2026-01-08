'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';

const SEED_WORDS = ['apple', 'banana', 'cherry', 'dragon', 'eagle', 'falcon', 'grape', 'honey', 'igloo', 'jungle', 'kiwi', 'lemon'];
const DISPLAY_TIME = 5000;

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

export default function SeedPhraseVault({ onInteract }) {
    const [stage, setStage] = useState('ready');
    const [timeLeft, setTimeLeft] = useState(DISPLAY_TIME / 1000);
    const [shuffledWords, setShuffledWords] = useState([]);
    const [userOrder, setUserOrder] = useState([]);
    const [result, setResult] = useState(null);

    useEffect(() => {
        let timer;
        if (stage === 'memorizing' && timeLeft > 0) {
            timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        } else if (stage === 'memorizing' && timeLeft === 0) {
            setStage('ordering');
            setShuffledWords(shuffleArray(SEED_WORDS));
            setUserOrder(shuffleArray(SEED_WORDS));
        }
        return () => clearTimeout(timer);
    }, [stage, timeLeft]);

    const startGame = () => {
        setStage('memorizing');
        setTimeLeft(DISPLAY_TIME / 1000);
        setResult(null);
        if (onInteract) onInteract('seed-phrase');
    };

    const checkOrder = () => {
        const isCorrect = userOrder.every((word, i) => word === SEED_WORDS[i]);
        setResult(isCorrect);
        setStage(isCorrect ? 'success' : 'failed');
    };

    const reset = () => {
        setStage('ready');
        setTimeLeft(DISPLAY_TIME / 1000);
        setUserOrder([]);
        setResult(null);
    };

    return (
        <motion.div className="glass-card widget-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="widget-title"><span>🔐</span> Seed Phrase Vault Challenge</div>
            <div className="widget-subtitle">Memorize the 12 words in order, then arrange them correctly to unlock the treasure!</div>

            <AnimatePresence mode="wait">
                {stage === 'ready' && (
                    <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', padding: '40px 20px' }}>
                        <div style={{ fontSize: '60px', marginBottom: '16px' }}>🏆</div>
                        <div style={{ fontSize: '16px', marginBottom: '24px', color: 'var(--text-secondary)' }}>Ready to test your memory?<br />You&apos;ll have 5 seconds to memorize 12 words.</div>
                        <motion.button className="btn btn-primary" onClick={startGame} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>🎮 Start Challenge</motion.button>
                    </motion.div>
                )}

                {stage === 'memorizing' && (
                    <motion.div key="memorizing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                            <div style={{ fontSize: '24px' }}>⏱️</div>
                            <motion.div key={timeLeft} initial={{ scale: 1.5 }} animate={{ scale: 1 }} style={{ fontSize: '32px', fontWeight: '800', color: timeLeft <= 2 ? 'var(--accent-red)' : 'var(--accent-cyan)' }}>{timeLeft}s</motion.div>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                            {SEED_WORDS.map((word, i) => (
                                <motion.div key={word} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} style={{ background: 'rgba(139,92,246,0.2)', border: '1px solid var(--accent-purple)', borderRadius: '8px', padding: '12px', textAlign: 'center' }}>
                                    <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{i + 1}</div>
                                    <div style={{ fontSize: '13px', fontWeight: '600' }}>{word}</div>
                                </motion.div>
                            ))}
                        </div>
                        <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px', color: 'var(--accent-orange)' }}>⚡ MEMORIZE NOW!</div>
                    </motion.div>
                )}

                {stage === 'ordering' && (
                    <motion.div key="ordering" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <div style={{ textAlign: 'center', marginBottom: '16px', color: 'var(--accent-cyan)' }}>👆 Drag words into correct order (1-12)</div>
                        <Reorder.Group axis="y" values={userOrder} onReorder={setUserOrder} style={{ display: 'flex', flexDirection: 'column', gap: '6px', listStyle: 'none', padding: 0, margin: 0 }}>
                            {userOrder.map((word, i) => (
                                <Reorder.Item key={word} value={word} style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid var(--border-glow)', borderRadius: '8px', padding: '10px 16px', cursor: 'grab', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', minWidth: '20px' }}>{i + 1}.</span>
                                    <span style={{ fontSize: '14px', fontWeight: '500' }}>{word}</span>
                                    <span style={{ marginLeft: 'auto', fontSize: '16px', opacity: 0.5 }}>⋮⋮</span>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                        <motion.button className="btn btn-primary" onClick={checkOrder} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ width: '100%', marginTop: '16px' }}>🔓 Unlock Vault</motion.button>
                    </motion.div>
                )}

                {(stage === 'success' || stage === 'failed') && (
                    <motion.div key="result" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '40px 20px' }}>
                        <motion.div animate={result ? { rotate: [0, -10, 10, 0] } : { x: [-5, 5, -5, 5, 0] }} style={{ fontSize: '60px', marginBottom: '16px' }}>{result ? '🎉' : '❌'}</motion.div>
                        <div style={{ fontSize: '20px', fontWeight: '700', color: result ? 'var(--accent-green)' : 'var(--accent-red)', marginBottom: '8px' }}>{result ? 'Treasure Unlocked!' : 'Wrong Order!'}</div>
                        <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>{result ? 'You correctly remembered your seed phrase!' : 'This is why writing down your seed phrase is critical!'}</div>
                        <motion.button className="btn btn-secondary" onClick={reset} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>🔄 Try Again</motion.button>
                    </motion.div>
                )}
            </AnimatePresence>

            <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(249,115,22,0.1)', borderRadius: 'var(--border-radius-sm)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                ⚠️ <strong>Real seed phrases</strong> are 12-24 words. Lose them = lose your crypto forever. Never store them digitally!
            </div>
        </motion.div>
    );
}
