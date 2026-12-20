import { useState, useCallback, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from './components/Header.jsx';
import ProductForm from './components/ProductForm.jsx';
import ProductTable from './components/ProductTable.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import { clearProducts } from './actions/products.js';
import { initAudio, playSound } from './utils/audio.js';

export default function App() {
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);

  const showToast = useCallback((message, duration = 1800) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), duration);
  }, []);

  /* --- Инициализация аудио по первому взаимодействию --- */
  useEffect(() => {
    const handler = () => initAudio();
    document.addEventListener('click', handler, { once: true });
    document.addEventListener('keydown', handler, { once: true });
    return () => {
      document.removeEventListener('click', handler);
      document.removeEventListener('keydown', handler);
    };
  }, []);

  /* --- Очистка таймера тоста --- */
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  /* --- Автофокус на поле названия --- */
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (window.innerWidth > 700) document.getElementById('nameInput')?.focus();
    }, 300);
    return () => window.clearTimeout(timer);
  }, []);

  const handleClear = useCallback(() => {
    initAudio();
    if (!products.length) { playSound('error'); showToast('Список пуст', 1200); return; }
    if (!window.confirm('Удалить все продукты?')) return;
    playSound('clear');
    dispatch(clearProducts());
    showToast('Список очищен', 1500);
  }, [products.length, dispatch, showToast]);

  return (
    <>
      <main className="app-card" role="main">
        <Header />
        <ProductForm showToast={showToast} />
        <ProductTable showToast={showToast} />
        <Footer onClear={handleClear} />
      </main>
      <Toast message={toast} />
    </>
  );
}