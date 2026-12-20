import { createStore } from 'redux';
import productReducer from './productReducer';
import { loadProducts, saveProducts } from '../utils/storage';
import { initProducts } from '../actions/products';

const store = createStore(productReducer);

const saved = loadProducts();
if (saved.length > 0) store.dispatch(initProducts(saved));

store.subscribe(() => saveProducts(store.getState().products));

export default store;