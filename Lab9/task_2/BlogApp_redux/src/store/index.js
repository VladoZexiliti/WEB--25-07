import { createStore } from 'redux';
import postsReducer from './postsReducer';
import { loadPosts, savePosts } from '../utils/storage';
import { seedPosts } from '../utils/seedPosts';
import { initPosts } from '../actions/posts';

const store = createStore(postsReducer);

const saved = loadPosts(seedPosts);
if (saved.length > 0) {
  store.dispatch(initPosts(saved));
}

store.subscribe(() => {
  savePosts(store.getState().posts);
});

export default store;