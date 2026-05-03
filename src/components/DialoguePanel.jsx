import { motion, AnimatePresence } from 'framer-motion';
import TypewriterText from './TypewriterText';

export default function DialoguePanel({ speaker, text, portrait, isTyping, onTypingComplete }) {
  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Panel container — punk comic rough border style */}
      <div
        className="relative bg-white"
        style={{
          border: '3px solid #000',
          boxShadow: '6px 6px 0 #df1078',
        }}
      >
        {/* Speaker name */}
        <div className="flex items-center gap-3 px-5 pt-5 pb-3">
          <span
            className="text-xs tracking-[0.3em] uppercase px-2 py-0.5"
            style={{
              color: '#fff',
              fontFamily: 'monospace',
              background: '#df1078',
            }}
          >
            {speaker}
          </span>
          <span className="flex-1 h-px" style={{ background: '#df1078' }} />
        </div>

        {/* Portrait placeholder + text */}
        <div className="flex gap-4 px-5 pb-5">
          {portrait && (
            <div
              className="flex-shrink-0 w-14 h-14 overflow-hidden"
              style={{
                border: '2px solid #000',
                background: '#fff',
              }}
            >
              {portrait}
            </div>
          )}
          <p
            className="text-base leading-relaxed flex-1"
            style={{
              fontFamily: 'Georgia, serif',
              color: '#111',
              fontSize: '0.95rem',
              lineHeight: '1.75',
            }}
          >
            <TypewriterText
              text={text}
              speed={30}
              onComplete={onTypingComplete}
            />
          </p>
        </div>
      </div>
    </motion.div>
  );
}
