import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { selectCurrentUser } from '../features/auth/authSlice';
import { addTask } from '../features/tasks/tasksSlice';

export default function Home() {
  const user = useSelector(selectCurrentUser);
  const news = useSelector(s => s.news.items);
  const services = useSelector(s => s.services.items);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const [expandedNews, setExpandedNews] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') {
        setExpandedNews(null);
        setSelectedService(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const takeService = service => {
    if (!user) return;
    dispatch(
      addTask({
        userId: user.id,
        title: service.title,
        description: service.description,
        category: service.category,
        deadline: '',
      })
    );
    setSelectedService(null);
    setToast('Шаблон добавлен в ваши задачи');
  };

  return (
    <div className="page">
      <section>
        <h1 className="feed-title">ЛЕНТА</h1>

        <div className="news-list">
          {news.map(item => (
            <article
              key={item.id}
              className="glow news-card"
              onClick={() => setExpandedNews(item)}
            >
              <div className="glow-inner">
                <h2 className="news-title">{item.title}</h2>
                <p className="news-text">{item.text}</p>
                <span className="news-date">{item.date}</span>
              </div>
            </article>
          ))}

          {user?.role === 'admin' && (
            <button
              type="button"
              className="glow news-card plus-card"
              onClick={() => nav('/admin/news')}
              title="Добавить пост в ленту"
            >
              <div className="glow-inner">+</div>
            </button>
          )}
        </div>
      </section>

      <section>
        <h2 className="section-title">Услуги и шаблоны</h2>
        <p className="page-subtitle">
          Готовые задачи, чек-листы и задания на каждый день
        </p>

        <div className="services-grid">
          {services.map(s => (
            <article
              key={s.id}
              className="glow service-card"
              onClick={() => setSelectedService(s)}
            >
              <div className="glow-inner">
                <h3>{s.title}</h3>
                <p className="service-desc">{s.description}</p>
                <span className="tag">{s.category}</span>
              </div>
            </article>
          ))}

          {user?.role === 'admin' && (
            <button
              type="button"
              className="glow service-card plus-card"
              onClick={() => nav('/admin/services')}
              title="Добавить услугу"
            >
              <div className="glow-inner">+</div>
            </button>
          )}
        </div>

        {services.length === 0 && (
          <p className="muted">
            Пока нет услуг. Администратор может добавить их через кнопку «+».
          </p>
        )}
      </section>

      {expandedNews && (
        <div className="news-overlay" onClick={() => setExpandedNews(null)}>
          <div className="news-modal" onClick={e => e.stopPropagation()}>
            <article className="glow fast is-active">
              <div className="glow-inner">
                <h2 className="news-title">{expandedNews.title}</h2>
                <p className="news-full-text">{expandedNews.text}</p>
                <div className="modal-actions">
                  <button
                    className="btn-gradient"
                    onClick={() => setExpandedNews(null)}
                  >
                    Назад
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      )}

      {selectedService && (
        <div className="news-overlay" onClick={() => setSelectedService(null)}>
          <div className="news-modal" onClick={e => e.stopPropagation()}>
            <article className="glow fast is-active">
              <div className="glow-inner">
                <h2>{selectedService.title}</h2>
                <span className="tag">{selectedService.category}</span>
                <p className="news-full-text">{selectedService.description}</p>

                <div className="modal-actions">
                  {user ? (
                    <button
                      className="btn-gradient"
                      onClick={() => takeService(selectedService)}
                    >
                      Взять в мои задачи
                    </button>
                  ) : (
                    <button
                      className="btn-gradient"
                      onClick={() => {
                        setSelectedService(null);
                        nav('/login');
                      }}
                    >
                      Войти, чтобы использовать
                    </button>
                  )}

                  <button
                    className="btn-ghost"
                    onClick={() => setSelectedService(null)}
                  >
                    Закрыть
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}