import { ADD_POST, DELETE_POST, INIT_POSTS } from '../actions/posts';

const initialState = { posts: [] };

export default function postsReducer(state = initialState, action) {
  switch (action.type) {
    case INIT_POSTS:
      return { ...state, posts: action.posts };
    case ADD_POST:
      return { ...state, posts: [action.post, ...state.posts] };
    case DELETE_POST:
      return { ...state, posts: state.posts.filter((p) => p.id !== action.id) };
    default:
      return state;
  }
}