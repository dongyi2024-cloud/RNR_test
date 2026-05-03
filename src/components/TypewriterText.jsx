import { useEffect, useState, useRef, useCallback } from 'react';

export default function TypewriterText({ text, speed = 35, onComplete }) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  // Use ref so the effect always sees the latest onComplete
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let i = 0;
    let finished = false;

    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        if (!finished) {
          finished = true;
          setDone(true);
          onCompleteRef.current?.();
        }
      }
    }, speed);

    return () => {
      clearInterval(interval);
      if (!finished) {
        finished = true;
        setDone(true);
        onCompleteRef.current?.();
      }
    };
  }, [text, speed]);

  return (
    <span>
      {displayed}
      {!done && (
        <span
          className="inline-block ml-0.5 w-2 h-4 align-middle animate-pulse"
          style={{ background: '#c4a91a', opacity: 0.9 }}
        />
      )}
    </span>
  );
}