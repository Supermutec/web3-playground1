'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NFT_PRICE = 3;

export default function VendingMachine({ onInteract }) {
    const [coins, setCoins] = useState(0);
    const [stage, setStage] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const insertCoin = () => {
        if (coins < 5) {
            setCoins(prev => prev + 1);
            if (onInteract) onInteract('vending-machine');
        }
    };

    const tryPurchase = () => {
        if (coins >= NFT_PRICE) {
            setStage('success');
            setTimeout(() => { setCoins(0); setStage('idle'); }, 3000);
        } else {
            setStage('error');
            setErrorMessage(`403 Error: Logic Failed - Need ${NFT_PRICE} coins, got ${coins}`);
            setTimeout(() => { setStage('idle'); setErrorMessage(''); }, 2500);
        }
    };

    return (
        <motion.div className="glass-card widget-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="widget-title"><span>🏪</span> Smart Vending Machine</div>
            <div className="widget-subtitle">Insert coins and try to buy an NFT—contracts only execute if conditions are met!</div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
                <motion.div
                    style={{ background: 'linear-gradient(180deg, rgba(30,30,50,0.8), rgba(20,20,35,0.9))', border: '3px solid var(--accent-purple)', borderRadius: 'var(--border-radius)', padding: '20px' }}
                    animate={stage === 'error' ? { x: [-5, 5, -5, 5, 0] } : {}}
                >
                    <div style={{ textAlign: 'center', padding: '8px', background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-pink))', borderRadius: '8px', marginBottom: '16px', fontWeight: '700' }}>
                        🎨 NFT Dispenser
                    </div>
                    <div style={{ background: stage === 'error' ? 'rgba(239,68,68,0.3)' : stage === 'success' ? 'rgba(34,197,94,0.3)' : 'rgba(0,0,0,0.5)', borderRadius: '12px', padding: '24px', textAlign: 'center', minHeight: '120px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <AnimatePresence mode="wait">
                            {stage === 'idle' && <motion.div key="idle"><div style={{ fontSize: '40px' }}>🖼️</div><div style={{ color: 'var(--accent-gold)', fontWeight: '700' }}>Price: {NFT_PRICE} 🪙</div></motion.div>}
                            {stage === 'success' && <motion.div key="success" initial={{ scale: 0 }} animate={{ scale: 1 }}><div style={{ fontSize: '50px' }}>🎉</div><div style={{ color: 'var(--accent-green)', fontWeight: '700' }}>NFT Purchased!</div></motion.div>}
                            {stage === 'error' && <motion.div key="error"><motion.div style={{ fontSize: '40px' }} animate={{ y: [0, -20, 50], opacity: [1, 1, 0] }}>🪙</motion.div><div style={{ color: 'var(--accent-red)', fontFamily: 'monospace', fontSize: '11px' }}>{errorMessage}</div></motion.div>}
                        </AnimatePresence>
                    </div>
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--border-radius-sm)', padding: '16px', textAlign: 'center' }}>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Coins: {coins} / {NFT_PRICE}</div>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginTop: '8px' }}>
                            {[...Array(5)].map((_, i) => <motion.span key={i} animate={{ scale: i < coins ? 1 : 0.5, opacity: i < coins ? 1 : 0.3 }} style={{ fontSize: '24px' }}>🪙</motion.span>)}
                        </div>
                    </div>
                    <div style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid var(--border-glow)', borderRadius: 'var(--border-radius-sm)', padding: '12px' }}>
                        <div style={{ fontSize: '11px', color: 'var(--accent-purple)', fontWeight: '600' }}>📜 Contract Logic</div>
                        <code style={{ fontSize: '10px', color: 'var(--text-secondary)', display: 'block', fontFamily: 'monospace' }}>if (coins {'>'}= 3) transferNFT(); else revert();</code>
                    </div>
                    <motion.button className="btn btn-secondary" onClick={insertCoin} disabled={coins >= 5} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>🪙 Insert Fake Coin</motion.button>
                    <motion.button className="btn btn-primary" onClick={tryPurchase} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>💳 Try to Purchase</motion.button>
                    {coins > 0 && <motion.button className="btn btn-secondary" onClick={() => setCoins(0)} style={{ fontSize: '12px' }}>🔄 Reset</motion.button>}
                </div>
            </div>

            <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(139,92,246,0.1)', borderRadius: 'var(--border-radius-sm)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                💡 <strong>Smart Contracts</strong> execute exactly as programmed. If conditions aren&apos;t met, the transaction reverts!
            </div>
        </motion.div>
    );
}
