import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { AdminProvider } from './hooks/useAdmin';
import { PayPalScriptProvider } from '@paypal/react-paypal-js';
import { useEffect } from 'react';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Calculators from './pages/Calculators';
import CalculatorDetail from './pages/CalculatorDetail';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Contact from './pages/Contact';

// Admin Pages
import AdminRoute from './admin/AdminRoute';
import AdminDashboard from './admin/AdminDashboard';
import AdminOrders from './admin/AdminOrders';
import AdminProducts from './admin/AdminProducts';
import AdminProductForm from './admin/AdminProductForm';
import AdminBlogs from './admin/AdminBlogs';
import AdminBlogForm from './admin/AdminBlogForm';
import AdminSettings from './admin/AdminSettings';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const paypalOptions = {
  "client-id": "Ab0TSRsj8uaIHI9iHrmxF-0jutXaFHxIPUEweSlMN3dwpgIYXsQIjjxj3_PSMfHtFx2YN85EMNUZ_9M4",
  currency: "USD",
  intent: "capture"
};

function App() {
  return (
    <ThemeProvider>
      <AdminProvider>
        <PayPalScriptProvider options={paypalOptions}>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Layout><Home /></Layout>} />
              <Route path="/calculators" element={<Layout><Calculators /></Layout>} />
              <Route path="/calculators/:slug" element={<Layout><CalculatorDetail /></Layout>} />
              <Route path="/blog" element={<Layout><Blog /></Layout>} />
              <Route path="/blog/:slug" element={<Layout><BlogPost /></Layout>} />
              <Route path="/products" element={<Layout><Products /></Layout>} />
              <Route path="/products/:slug" element={<Layout><ProductDetail /></Layout>} />
              <Route path="/about" element={<Layout><About /></Layout>} />
              <Route path="/contact" element={<Layout><Contact /></Layout>} />

              {/* Admin Routes */}
              <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
              <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
              <Route path="/admin/products/new" element={<AdminRoute><AdminProductForm /></AdminRoute>} />
              <Route path="/admin/products/edit/:id" element={<AdminRoute><AdminProductForm /></AdminRoute>} />
              <Route path="/admin/blogs" element={<AdminRoute><AdminBlogs /></AdminRoute>} />
              <Route path="/admin/blogs/new" element={<AdminRoute><AdminBlogForm /></AdminRoute>} />
              <Route path="/admin/blogs/edit/:id" element={<AdminRoute><AdminBlogForm /></AdminRoute>} />
              <Route path="/admin/settings" element={<AdminRoute><AdminSettings /></AdminRoute>} />
            </Routes>
          </BrowserRouter>
        </PayPalScriptProvider>
      </AdminProvider>
    </ThemeProvider>
  );
}

export default App;
