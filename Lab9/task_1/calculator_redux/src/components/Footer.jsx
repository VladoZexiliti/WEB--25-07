import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { formatPrice } from '../utils/format.js';

export default function Footer({ onClear }) {
  const products = useSelector((state) => state.products);
  const total = products.reduce((s, p) => s + p.price * p.quantity, 0);

  const [displayTotal, setDisplayTotal] = useState(total);
  const [pulse, setPulse] = useState(false);
  const prevTotal = useRef(total);

  useEffect(() => {
    const from = prevTotal.current;
    const to = total;

    if (Math.abs(to - from) < 0.001) {
      setDisplayTotal(to);
      return undefined;
    }

    prevTotal.current = to;
    const start = performance.now();
    const duration = 420;
    let raf = 0;

    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - t) ** 3;
      setDisplayTotal(from + (to - from) * eased);
      if (t < 1) raf = requestAnimationFrame(step);
      else setDisplayTotal(to);
    };

    raf = requestAnimationFrame(step);
    setPulse(true);
    const pulseTimer = window.setTimeout(() => setPulse(false), 520);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(pulseTimer);
    };
  }, [total]);

  return (
    <footer className="footer">
      <button type="button" className="clear-btn" onClick={onClear}>
        <svg className="icon"><use href="#i-trash" /></svg>
        <span>Очистить всё</span>
      </button>
      <div className="total-block">
        <span className="total-label">
          <svg className="icon"><use href="#i-coin" /></svg>
          Итого
        </span>
        <span className={`total-value${pulse ? ' pulse' : ''}`}>
          {formatPrice(displayTotal)}
        </span>
      </div>
    </footer>
  );
}