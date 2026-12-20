import { useSelector, useDispatch } from 'react-redux';
import PostCard from './PostCard.jsx';
import EmptyState from './EmptyState.jsx';
import { deletePost } from '../actions/posts.js';

export default function PostsList() {
  const posts = useSelector((state) => state.posts);
  const dispatch = useDispatch();

  if (posts.length === 0) return <EmptyState />;

  const handleDelete = (id) => dispatch(deletePost(id));

  return (
    <section className="posts-section" id="posts-list">
      <div className="section-head">
        <h2>Все посты</h2>
        <span className="count-pill">{posts.length}</span>
      </div>
      <ul className="posts-list">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} onDelete={handleDelete} />
        ))}
      </ul>
    </section>
  );
}