import { doc, getDoc, setDoc, deleteDoc, collection, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { Product, Order, Banner, ContactSettings } from '../types';
import { hashPassword } from '../utils/crypto';

// Admin Password Persistence in Firestore with SHA-256 Hashing
export const subscribeAdminPasswordHash = (onUpdate: (hash: string) => void) => {
  const docRef = doc(db, 'settings', 'admin_config');
  return onSnapshot(docRef, async (snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.data();
      if (data.passwordHash) {
        onUpdate(data.passwordHash);
      } else if (data.password) {
        // Migrate legacy plain-text password to hash
        const legacyHash = await hashPassword(data.password);
        await setDoc(docRef, { passwordHash: legacyHash }, { merge: true });
        onUpdate(legacyHash);
      } else {
        const defaultHash = await hashPassword('admin');
        await setDoc(docRef, { passwordHash: defaultHash }, { merge: true });
        onUpdate(defaultHash);
      }
    } else {
      // Seed default password hash ('admin') if not set in cloud
      const defaultHash = await hashPassword('admin');
      await setDoc(docRef, { passwordHash: defaultHash }, { merge: true });
      onUpdate(defaultHash);
    }
  }, (err) => {
    console.warn('Firestore password listener notice:', err);
  });
};

export const getAdminPasswordHashFromFirestore = async (): Promise<string> => {
  try {
    const docRef = doc(db, 'settings', 'admin_config');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      if (data.passwordHash) return data.passwordHash;
      if (data.password) {
        const h = await hashPassword(data.password);
        await setDoc(docRef, { passwordHash: h }, { merge: true });
        return h;
      }
    }
    const defaultHash = await hashPassword('admin');
    await setDoc(docRef, { passwordHash: defaultHash }, { merge: true });
    return defaultHash;
  } catch (err) {
    console.error('Error fetching admin password hash from Firestore:', err);
    return await hashPassword('admin');
  }
};

export const updateAdminPasswordInFirestore = async (newPasswordHash: string) => {
  try {
    const docRef = doc(db, 'settings', 'admin_config');
    await setDoc(docRef, { passwordHash: newPasswordHash, updatedAt: Date.now() }, { merge: true });
  } catch (err) {
    console.error('Error updating admin password in Firestore:', err);
  }
};

// Products Realtime Sync
export const subscribeProducts = (
  initialProducts: Product[],
  onUpdate: (products: Product[]) => void
) => {
  const colRef = collection(db, 'products');
  return onSnapshot(colRef, async (snapshot) => {
    if (snapshot.empty) {
      // Seed initial products to Firestore
      for (const prod of initialProducts) {
        await setDoc(doc(db, 'products', prod.id), prod, { merge: true });
      }
      onUpdate(initialProducts);
    } else {
      const prods: Product[] = [];
      snapshot.forEach((docSnap) => {
        prods.push(docSnap.data() as Product);
      });
      onUpdate(prods);
    }
  }, (err) => {
    console.warn('Firestore products listener notice:', err);
  });
};

export const saveProductToFirestore = async (product: Product) => {
  try {
    const docRef = doc(db, 'products', product.id);
    await setDoc(docRef, product, { merge: true });
  } catch (err) {
    console.error('Error saving product to Firestore:', err);
  }
};

export const deleteProductFromFirestore = async (productId: string) => {
  try {
    const docRef = doc(db, 'products', productId);
    await deleteDoc(docRef);
  } catch (err) {
    console.error('Error deleting product from Firestore:', err);
  }
};

// Orders Realtime Sync
export const subscribeOrders = (
  initialOrders: Order[],
  onUpdate: (orders: Order[]) => void
) => {
  const colRef = collection(db, 'orders');
  return onSnapshot(colRef, async (snapshot) => {
    if (snapshot.empty) {
      for (const ord of initialOrders) {
        await setDoc(doc(db, 'orders', ord.id), ord, { merge: true });
      }
      onUpdate(initialOrders);
    } else {
      const orders: Order[] = [];
      snapshot.forEach((docSnap) => {
        orders.push(docSnap.data() as Order);
      });
      onUpdate(orders);
    }
  }, (err) => {
    console.warn('Firestore orders listener notice:', err);
  });
};

export const saveOrderToFirestore = async (order: Order) => {
  try {
    const docRef = doc(db, 'orders', order.id);
    await setDoc(docRef, order, { merge: true });
  } catch (err) {
    console.error('Error saving order to Firestore:', err);
  }
};

// Banners Realtime Sync
export const subscribeBanners = (
  initialBanners: Banner[],
  onUpdate: (banners: Banner[]) => void
) => {
  const colRef = collection(db, 'banners');
  return onSnapshot(colRef, async (snapshot) => {
    if (snapshot.empty) {
      for (const banner of initialBanners) {
        await setDoc(doc(db, 'banners', banner.id), banner, { merge: true });
      }
      onUpdate(initialBanners);
    } else {
      const banners: Banner[] = [];
      snapshot.forEach((docSnap) => {
        banners.push(docSnap.data() as Banner);
      });
      onUpdate(banners);
    }
  }, (err) => {
    console.warn('Firestore banners listener notice:', err);
  });
};

export const saveBannerToFirestore = async (banner: Banner) => {
  try {
    const docRef = doc(db, 'banners', banner.id);
    await setDoc(docRef, banner, { merge: true });
  } catch (err) {
    console.error('Error saving banner to Firestore:', err);
  }
};

export const deleteBannerFromFirestore = async (bannerId: string) => {
  try {
    const docRef = doc(db, 'banners', bannerId);
    await deleteDoc(docRef);
  } catch (err) {
    console.error('Error deleting banner from Firestore:', err);
  }
};

// Contact Settings Realtime Sync
export const subscribeContactSettings = (
  defaultSettings: ContactSettings,
  onUpdate: (settings: ContactSettings) => void
) => {
  const docRef = doc(db, 'settings', 'contact_info');
  return onSnapshot(docRef, async (snapshot) => {
    if (snapshot.exists()) {
      onUpdate(snapshot.data() as ContactSettings);
    } else {
      await setDoc(docRef, defaultSettings, { merge: true });
      onUpdate(defaultSettings);
    }
  }, (err) => {
    console.warn('Firestore contact settings listener notice:', err);
  });
};

export const saveContactSettingsToFirestore = async (settings: ContactSettings) => {
  try {
    const docRef = doc(db, 'settings', 'contact_info');
    await setDoc(docRef, settings, { merge: true });
  } catch (err) {
    console.error('Error saving contact settings to Firestore:', err);
  }
};

