import { useEffect } from 'react';
import { useRoute } from './hooks/useRoute.js';
import { useMouseParallax } from './hooks/useMouseParallax.js';
import { useFallingLeaves } from './hooks/useFallingLeaves.js';
import { useBgRipple } from './hooks/useBgRipple.js';
import TopNav from './components/TopNav.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import HomePage from './pages/HomePage.jsx';
import NewPostPage from './pages/NewPostPage.jsx';
import PostPage from './pages/PostPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  const route = useRoute();

  useMouseParallax();
  useFallingLeaves();
  useBgRipple();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.path]);

  const page =
    route.name === 'home' ? <HomePage /> :
    route.name === 'new' ? <NewPostPage /> :
    route.name === 'post' ? <PostPage id={route.id} /> :
    <NotFoundPage />;

  return (
    <div className="app-shell">
      <TopNav route={route} />
      <main className="page-wrap" key={route.path}>{page}</main>
      <SiteFooter />
    </div>
  );
}