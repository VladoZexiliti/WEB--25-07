export const ADD_POST = 'POST_ADD';
export const DELETE_POST = 'POST_DELETE';
export const INIT_POSTS = 'POST_INIT';

export const addPost = (post) => ({ type: ADD_POST, post });
export const deletePost = (id) => ({ type: DELETE_POST, id });
export const initPosts = (posts) => ({ type: INIT_POSTS, posts });