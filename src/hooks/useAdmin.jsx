import { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy 
} from 'firebase/firestore';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminProducts, setAdminProducts] = useState([]);
  const [adminBlogs, setAdminBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [blogsLoaded, setBlogsLoaded] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    // Realtime listener for products
    const qProducts = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const unsubProducts = onSnapshot(qProducts, (snapshot) => {
      const productsData = [];
      snapshot.forEach((docSnap) => productsData.push({ id: docSnap.id, ...docSnap.data() }));
      setAdminProducts(productsData);
    });

    // Realtime listener for blogs
    const qBlogs = query(collection(db, 'blogs'), orderBy('createdAt', 'desc'));
    const unsubBlogs = onSnapshot(qBlogs, (snapshot) => {
      const blogsData = [];
      snapshot.forEach((docSnap) => blogsData.push({ id: docSnap.id, ...docSnap.data() }));
      setAdminBlogs(blogsData);
      setBlogsLoaded(true);
    });

    return () => {
      unsubProducts();
      unsubBlogs();
    };
  }, []);

  const login = async (username, password) => {
    const email = username.includes('@') ? username : `${username}@calcuto.pro`;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (error) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        // Auto-provision if it's the specific admin email, else fail
        if (email === 'admin@calcuto.pro' || email === 'admin') {
          try {
            await createUserWithEmailAndPassword(auth, 'admin@calcuto.pro', password);
            return true;
          } catch (createError) {
            console.error("Create admin error:", createError);
            return false;
          }
        }
      }
      console.error("Login error:", error);
      return false;
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  // ===== PRODUCTS CRUD =====
  const addProduct = async (product) => {
    const newProduct = {
      ...product,
      slug: slugify(product.name),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isAdmin: true,
    };
    await addDoc(collection(db, 'products'), newProduct);
  };

  const updateProduct = async (id, updates) => {
    const productRef = doc(db, 'products', id);
    await updateDoc(productRef, { ...updates, updatedAt: new Date().toISOString() });
  };

  const deleteProduct = async (id) => {
    await deleteDoc(doc(db, 'products', id));
  };

  // ===== BLOGS CRUD =====
  const addBlogPost = async (post) => {
    const newPost = {
      ...post,
      slug: slugify(post.title),
      publishDate: post.publishDate || new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isAdmin: true,
      author: { name: 'Admin', avatar: null },
    };
    await addDoc(collection(db, 'blogs'), newPost);
  };

  const updateBlogPost = async (id, updates) => {
    const blogRef = doc(db, 'blogs', id);
    await updateDoc(blogRef, { ...updates, updatedAt: new Date().toISOString() });
  };

  const deleteBlogPost = async (id) => {
    await deleteDoc(doc(db, 'blogs', id));
  };

  return (
    <AdminContext.Provider value={{
      isAuthenticated,
      loading,
      blogsLoaded,
      login,
      logout,
      adminProducts,
      addProduct,
      updateProduct,
      deleteProduct,
      adminBlogs,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
