import {
  ADD_PRODUCT, DELETE_PRODUCT, EDIT_PRODUCT,
  CLEAR_PRODUCTS, INIT_PRODUCTS,
} from '../actions/products';
import { uid } from '../utils/storage';

const initialState = { products: [] };

export default function productReducer(state = initialState, action) {
  switch (action.type) {
    case INIT_PRODUCTS:
      return { ...state, products: action.products };
    case ADD_PRODUCT:
      return { ...state, products: [{ id: uid(), ...action.product }, ...state.products] };
    case DELETE_PRODUCT:
      return { ...state, products: state.products.filter((p) => p.id !== action.id) };
    case EDIT_PRODUCT:
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.id ? { ...p, ...action.patch } : p
        ),
      };
    case CLEAR_PRODUCTS:
      return { ...state, products: [] };
    default:
      return state;
  }
}