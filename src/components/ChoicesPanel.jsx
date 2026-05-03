import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function GlitchButton({ children, onClick, selected }) {
  const [glitching, setGlitching] = useState(false);

  const handleClick = () => {
    setGlitching(true);
    setTimeout(() => {
      setGlitching(false);
      onClick();
    }, 500);
  };

  const borderColor = selected ? '#df1078' : '#000';

  return (
    <motion.button
      onClick={handleClick}
      className="relative overflow-hidden"
      style={{
        display: 'block',
        width: '100%',
        padding: '10px 16px',
        textAlign: 'left',
        cursor: 'pointer',
        border: `2px solid ${borderColor}`,
        fontFamily: 'Georgia, serif',
        fontSize: '0.9rem',
        lineHeight: '1.5',
        background: '#fff',
        color: '#111',
      }}
      whileHover={{
        boxShadow: `4px 4px 0 ${borderColor}`,
        x: 2,
        y: -1,
      }}
      whileTap={{ scale: 0.97 }}
      animate={glitching ? {
        x: [0, -6, 8, -4, 6, 0],
        skewX: [0, 3, -2, 1, 0],
      } : {}}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
    >
      {children}
    </motion.button>
  );
}

export default function ChoicesPanel({ choices, onSelect, disabled }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-2"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs tracking-[0.25em] uppercase px-2 py-0.5" style={{ color: '#fff', fontFamily: 'monospace', background: '#df1078' }}>
          请选择
        </span>
        <span className="flex-1 h-px" style={{ background: '#df1078' }} />
      </div>
      {choices.map((choice, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.1 }}
        >
          <GlitchButton
            onClick={() => {
              if (!disabled) {
                setSelectedIndex(i);
                onSelect(i);
              }
            }}
            selected={selectedIndex === i}
          >
            {choice}
          </GlitchButton>
        </motion.div>
      ))}
    </motion.div>
  );
}
