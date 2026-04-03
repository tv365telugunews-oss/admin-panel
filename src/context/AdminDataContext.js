import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AdminDataContext = createContext(null);
const API_BASE = (process.env.REACT_APP_API_BASE_URL || '').replace(/\/$/, '');

const initialProducts = [
  {
    id: 'P001',
    name: 'Fresh Red Tomatoes',
    category: 'Fruits & Veg',
    sku: 'VEG-TOM-500',
    stock: 22,
    minStockThreshold: 25,
    price: 38,
    isActive: true,
  },
  {
    id: 'P002',
    name: 'Organic Carrots',
    category: 'Fruits & Veg',
    sku: 'VEG-CAR-1KG',
    stock: 64,
    minStockThreshold: 20,
    price: 48,
    isActive: true,
  },
  {
    id: 'P003',
    name: 'Organic Honey',
    category: 'Grocery',
    sku: 'GRO-HON-500',
    stock: 9,
    minStockThreshold: 12,
    price: 220,
    isActive: true,
  },
  {
    id: 'P004',
    name: 'Fresh Milk',
    category: 'Dairy',
    sku: 'DAI-MLK-1L',
    stock: 0,
    minStockThreshold: 15,
    price: 60,
    isActive: false,
  },
];

const initialCustomers = [
  {
    id: 'C001',
    name: 'Priya Sharma',
    phone: '+91 9876543210',
    location: 'Madhapur',
    totalOrders: 24,
    totalSpent: 12450,
    isSHGMember: true,
  },
  {
    id: 'C002',
    name: 'Rajesh Kumar',
    phone: '+91 9876543211',
    location: 'Kondapur',
    totalOrders: 18,
    totalSpent: 8920,
    isSHGMember: false,
  },
  {
    id: 'C003',
    name: 'Lakshmi Devi',
    phone: '+91 9876543212',
    location: 'Gachibowli',
    totalOrders: 31,
    totalSpent: 18740,
    isSHGMember: true,
  },
  {
    id: 'C004',
    name: 'Arjun Reddy',
    phone: '+91 9876543213',
    location: 'HITEC City',
    totalOrders: 12,
    totalSpent: 6340,
    isSHGMember: false,
  },
];

const now = Date.now();
const initialOrders = [
  {
    id: 'ORD001',
    customerName: 'Priya Sharma',
    customerPhone: '+91 9876543210',
    total: 124,
    status: 'out_for_delivery',
    paymentMethod: 'UPI',
    storeName: 'Madhapur Dark Store',
    placedAt: new Date(now - 25 * 60 * 1000).toISOString(),
  },
  {
    id: 'ORD002',
    customerName: 'Rajesh Kumar',
    customerPhone: '+91 9876543211',
    total: 340,
    status: 'packed',
    paymentMethod: 'Card',
    storeName: 'Kondapur SHG Center',
    placedAt: new Date(now - 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ORD003',
    customerName: 'Lakshmi Devi',
    customerPhone: '+91 9876543212',
    total: 55,
    status: 'pending',
    paymentMethod: 'COD',
    storeName: 'Gachibowli Hub',
    placedAt: new Date(now - 90 * 60 * 1000).toISOString(),
  },
  {
    id: 'ORD004',
    customerName: 'Arjun Reddy',
    customerPhone: '+91 9876543213',
    total: 430,
    status: 'delivered',
    paymentMethod: 'UPI',
    storeName: 'Madhapur Dark Store',
    placedAt: new Date(now - 24 * 60 * 60 * 1000).toISOString(),
  },
];

function normalizeCollection(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  if (payload && Array.isArray(payload.data)) {
    return payload.data;
  }
  return [];
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const message = `Request failed (${response.status}) for ${path}`;
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export function AdminDataProvider({ children }) {
  const [orders, setOrders] = useState(initialOrders);
  const [products, setProducts] = useState(initialProducts);
  const [customers, setCustomers] = useState(initialCustomers);
  const [apiMode, setApiMode] = useState(API_BASE ? 'connecting' : 'mock');
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      if (!API_BASE) {
        return;
      }

      try {
        const [ordersPayload, productsPayload, customersPayload] = await Promise.all([
          apiRequest('/admin/orders'),
          apiRequest('/admin/products'),
          apiRequest('/admin/customers'),
        ]);

        if (!mounted) {
          return;
        }

        const liveOrders = normalizeCollection(ordersPayload);
        const liveProducts = normalizeCollection(productsPayload);
        const liveCustomers = normalizeCollection(customersPayload);

        if (liveOrders.length > 0) {
          setOrders(liveOrders);
        }
        if (liveProducts.length > 0) {
          setProducts(liveProducts);
        }
        if (liveCustomers.length > 0) {
          setCustomers(liveCustomers);
        }

        setApiMode('live');
      } catch (error) {
        if (!mounted) {
          return;
        }
        setApiMode('mock');
        setApiError(error.message);
      }
    }

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );

    if (API_BASE) {
      apiRequest(`/admin/orders/${orderId}`, {
        method: 'PATCH',
        body: { status },
      }).catch((error) => {
        setApiError(error.message);
      });
    }
  };

  const updateStock = (productId, stock) => {
    const nextStock = Math.max(0, stock);
    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId ? { ...product, stock: nextStock } : product
      )
    );

    if (API_BASE) {
      apiRequest(`/admin/products/${productId}/stock`, {
        method: 'PATCH',
        body: { stock: nextStock },
      }).catch((error) => {
        setApiError(error.message);
      });
    }
  };

  const stats = useMemo(() => {
    const today = new Date().toDateString();
    const todayOrders = orders.filter(
      (order) => new Date(order.placedAt).toDateString() === today
    );

    return {
      todayOrders: todayOrders.length,
      todayRevenue: todayOrders.reduce((sum, order) => sum + order.total, 0),
      pendingDispatch: orders.filter(
        (order) => order.status === 'confirmed' || order.status === 'packed'
      ).length,
      lowStock: products.filter((product) => product.stock <= product.minStockThreshold).length,
      activeCustomers: customers.filter((customer) => customer.totalOrders > 0).length,
    };
  }, [orders, products, customers]);

  const value = {
    orders,
    products,
    customers,
    stats,
    updateOrderStatus,
    updateStock,
    apiMode,
    apiError,
    apiBase: API_BASE,
  };

  return <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>;
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx) {
    throw new Error('useAdminData must be used inside AdminDataProvider');
  }
  return ctx;
}
