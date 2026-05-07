import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { db } from './firebase';
import { products as mockProducts } from '../data/mockData';

let cachedProducts = null;

export const fetchProducts = async () => {
  // 1. Return cached products if available (instant load)
  if (cachedProducts) return cachedProducts;

  try {
    const productsCollection = collection(db, 'products');
    const snapshot = await getDocs(productsCollection);

    if (snapshot.empty) {
      // 2. If Firestore is empty, seed it in the background and return mock data immediately
      console.log('Firestore empty, seeding in background...');
      seedProductsInBackground(); // Don't await this
      cachedProducts = mockProducts.map(p => ({ ...p, id: p.id.toString() }));
      return cachedProducts;
    }

    cachedProducts = snapshot.docs.map(doc => doc.data());
    return cachedProducts;
  } catch (error) {
    console.warn('Firestore unavailable, using local mock data.');
    // Fallback to mock data if offline
    cachedProducts = mockProducts.map(p => ({ ...p, id: p.id.toString() }));
    return cachedProducts;
  }
};

const seedProductsInBackground = async () => {
  try {
    for (const product of mockProducts) {
      await setDoc(doc(db, 'products', product.id.toString()), {
        ...product,
        id: product.id.toString(),
        stock: 100
      });
    }
  } catch (error) {
    console.error('Background seeding failed', error);
  }
};

// Clear cache (useful for hard refreshes)
export const clearProductCache = () => {
  cachedProducts = null;
};
