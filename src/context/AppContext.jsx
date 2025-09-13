import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  products: [],
  payments: [],
  subscriptions: [],
  analytics: {
    totalRevenue: 0,
    activeSubscriptions: 0,
    totalProducts: 0,
    monthlyGrowth: 0,
  },
  isAuthenticated: false,
}

// Sample data for demo
const sampleData = {
  products: [
    {
      productId: '1',
      name: 'Complete React Course',
      description: 'Comprehensive React.js course with 50+ lessons',
      price: 99.99,
      type: 'digital',
      createdAt: new Date('2024-01-15'),
      sales: 45,
    },
    {
      productId: '2',
      name: 'Design System Templates',
      description: 'Premium design system components for Figma',
      price: 49.99,
      type: 'digital',
      createdAt: new Date('2024-02-01'),
      sales: 32,
    },
    {
      productId: '3',
      name: 'Monthly Coaching',
      description: '1-on-1 business coaching sessions',
      price: 199.99,
      type: 'service',
      createdAt: new Date('2024-01-01'),
      sales: 12,
    },
  ],
  payments: [
    {
      paymentId: '1',
      amount: 99.99,
      currency: 'USD',
      status: 'completed',
      customerEmail: 'john@example.com',
      productName: 'Complete React Course',
      createdAt: new Date('2024-01-20'),
    },
    {
      paymentId: '2',
      amount: 49.99,
      currency: 'USD',
      status: 'completed',
      customerEmail: 'sarah@example.com',
      productName: 'Design System Templates',
      createdAt: new Date('2024-01-22'),
    },
    {
      paymentId: '3',
      amount: 199.99,
      currency: 'USD',
      status: 'pending',
      customerEmail: 'mike@example.com',
      productName: 'Monthly Coaching',
      createdAt: new Date('2024-01-23'),
    },
  ],
  subscriptions: [
    {
      subscriptionId: '1',
      customerEmail: 'alice@example.com',
      productName: 'Monthly Coaching',
      amount: 199.99,
      status: 'active',
      billingInterval: 'monthly',
      nextBillingDate: new Date('2024-02-15'),
      startDate: new Date('2024-01-15'),
    },
    {
      subscriptionId: '2',
      customerEmail: 'bob@example.com',
      productName: 'Premium Support',
      amount: 29.99,
      status: 'active',
      billingInterval: 'monthly',
      nextBillingDate: new Date('2024-02-10'),
      startDate: new Date('2024-01-10'),
    },
  ],
}

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      }
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
      }
    case 'LOAD_DATA':
      return {
        ...state,
        ...action.payload,
        analytics: {
          totalRevenue: action.payload.payments
            .filter(p => p.status === 'completed')
            .reduce((sum, p) => sum + p.amount, 0),
          activeSubscriptions: action.payload.subscriptions.filter(s => s.status === 'active').length,
          totalProducts: action.payload.products.length,
          monthlyGrowth: 15.3,
        },
      }
    case 'ADD_PRODUCT':
      const newProducts = [...state.products, action.payload]
      return {
        ...state,
        products: newProducts,
        analytics: {
          ...state.analytics,
          totalProducts: newProducts.length,
        },
      }
    case 'ADD_PAYMENT':
      const newPayments = [...state.payments, action.payload]
      return {
        ...state,
        payments: newPayments,
        analytics: {
          ...state.analytics,
          totalRevenue: newPayments
            .filter(p => p.status === 'completed')
            .reduce((sum, p) => sum + p.amount, 0),
        },
      }
    case 'ADD_SUBSCRIPTION':
      const newSubscriptions = [...state.subscriptions, action.payload]
      return {
        ...state,
        subscriptions: newSubscriptions,
        analytics: {
          ...state.analytics,
          activeSubscriptions: newSubscriptions.filter(s => s.status === 'active').length,
        },
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    // Load sample data on app start
    dispatch({ type: 'LOAD_DATA', payload: sampleData })
  }, [])

  const login = (userData) => {
    dispatch({ type: 'LOGIN', payload: userData })
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
  }

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      productId: Date.now().toString(),
      createdAt: new Date(),
      sales: 0,
    }
    dispatch({ type: 'ADD_PRODUCT', payload: newProduct })
  }

  const addPayment = (payment) => {
    const newPayment = {
      ...payment,
      paymentId: Date.now().toString(),
      createdAt: new Date(),
    }
    dispatch({ type: 'ADD_PAYMENT', payload: newPayment })
  }

  const addSubscription = (subscription) => {
    const newSubscription = {
      ...subscription,
      subscriptionId: Date.now().toString(),
      startDate: new Date(),
    }
    dispatch({ type: 'ADD_SUBSCRIPTION', payload: newSubscription })
  }

  const value = {
    ...state,
    login,
    logout,
    addProduct,
    addPayment,
    addSubscription,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}