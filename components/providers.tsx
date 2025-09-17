'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { toast } from '@/hooks/use-toast';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  rating: number;
  description: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}

interface AppState {
  products: Product[];
  cart: CartItem[];
  user: User | null;
  orders: Order[];
  notifications: Array<{ id: string; message: string; type: 'info' | 'success' | 'warning' | 'error' }>;
}

type Action = 
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'UPDATE_PRODUCT_STOCK'; payload: { id: string; stock: number } }
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { id: string; status: Order['status'] } }
  | { type: 'ADD_NOTIFICATION'; payload: { message: string; type: 'info' | 'success' | 'warning' | 'error' } }
  | { type: 'REMOVE_NOTIFICATION'; payload: string };

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

const initialState: AppState = {
  products: [],
  cart: [],
  user: null,
  orders: [],
  notifications: [],
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    
    case 'UPDATE_PRODUCT_STOCK':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id
            ? { ...product, stock: action.payload.stock }
            : product
        ),
      };
    
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'ADD_ORDER':
      return { ...state, orders: [...state.orders, action.payload] };
    
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id
            ? { ...order, status: action.payload.status }
            : order
        ),
      };
    
    case 'ADD_NOTIFICATION':
      const newNotification = {
        id: Date.now().toString(),
        message: action.payload.message,
        type: action.payload.type,
      };
      return {
        ...state,
        notifications: [...state.notifications, newNotification],
      };
    
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    
    default:
      return state;
  }
}

export function Providers({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Simulate real-time updates
  useEffect(() => {
    // Initialize products
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Wireless Bluetooth Headphones',
        price: 299.99,
        image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'Electronics',
        stock: 15,
        rating: 4.5,
        description: 'Premium wireless headphones with noise cancellation and superior sound quality.',
      },
      {
        id: '2',
        name: 'Smart Fitness Watch',
        price: 199.99,
        image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'Electronics',
        stock: 23,
        rating: 4.3,
        description: 'Advanced fitness tracking with heart rate monitoring and GPS.',
      },
      {
        id: '3',
        name: 'Minimalist Leather Backpack',
        price: 89.99,
        image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'Fashion',
        stock: 8,
        rating: 4.7,
        description: 'Stylish and functional leather backpack perfect for work and travel.',
      },
      {
        id: '4',
        name: 'Organic Cotton T-Shirt',
        price: 29.99,
        image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'Fashion',
        stock: 45,
        rating: 4.2,
        description: 'Comfortable organic cotton t-shirt in various colors and sizes.',
      },
      {
        id: '5',
        name: 'Professional Camera Lens',
        price: 899.99,
        image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'Electronics',
        stock: 3,
        rating: 4.9,
        description: 'High-quality professional camera lens for stunning photography.',
      },
      {
        id: '6',
        name: 'Handcrafted Wooden Watch',
        price: 149.99,
        image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'Fashion',
        stock: 12,
        rating: 4.4,
        description: 'Unique handcrafted wooden watch with precise movement.',
      },
    ];

    dispatch({ type: 'SET_PRODUCTS', payload: mockProducts });

    // Simulate real-time stock updates
    const stockUpdateInterval = setInterval(() => {
      const randomProduct = mockProducts[Math.floor(Math.random() * mockProducts.length)];
      const stockChange = Math.floor(Math.random() * 5) - 2; // -2 to +2
      const newStock = Math.max(0, randomProduct.stock + stockChange);
      
      dispatch({
        type: 'UPDATE_PRODUCT_STOCK',
        payload: { id: randomProduct.id, stock: newStock }
      });

      if (newStock <= 5 && newStock > 0) {
        dispatch({
          type: 'ADD_NOTIFICATION',
          payload: {
            message: `Low stock alert: ${randomProduct.name} has only ${newStock} items left!`,
            type: 'warning'
          }
        });
      }
    }, 10000);

    return () => clearInterval(stockUpdateInterval);
  }, []);

  // Show notifications as toasts
  useEffect(() => {
    state.notifications.forEach(notification => {
      toast({
        title: notification.type === 'error' ? 'Error' : notification.type === 'success' ? 'Success' : notification.type === 'warning' ? 'Warning' : 'Info',
        description: notification.message,
        variant: notification.type === 'error' ? 'destructive' : 'default',
      });
      
      setTimeout(() => {
        dispatch({ type: 'REMOVE_NOTIFICATION', payload: notification.id });
      }, 5000);
    });
  }, [state.notifications]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within a Providers component');
  }
  return context;
}