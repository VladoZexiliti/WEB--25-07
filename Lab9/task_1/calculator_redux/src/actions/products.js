export const ADD_PRODUCT = 'PRODUCT_ADD';
export const DELETE_PRODUCT = 'PRODUCT_DELETE';
export const EDIT_PRODUCT = 'PRODUCT_EDIT';
export const CLEAR_PRODUCTS = 'PRODUCT_CLEAR';
export const INIT_PRODUCTS = 'PRODUCT_INIT';

export const addProduct = (product) => ({ type: ADD_PRODUCT, product });
export const deleteProduct = (id) => ({ type: DELETE_PRODUCT, id });
export const editProduct = (id, patch) => ({ type: EDIT_PRODUCT, id, patch });
export const clearProducts = () => ({ type: CLEAR_PRODUCTS });
export const initProducts = (products) => ({ type: INIT_PRODUCTS, products });