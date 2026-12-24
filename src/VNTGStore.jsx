import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Copy,
  Database,
  Download,
  Edit3,
  Eye,
  EyeOff,
  Filter,
  FlipHorizontal,
  Grid,
  Heart,
  Image as ImageIcon,
  Key,
  Layers,
  Link2,
  Lock,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  RotateCcw,
  RotateCw,
  Ruler,
  Save,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';

/* ============================================================================
   1. BRAND CONFIGURATION, EXACT COPY & CONSTANTS
   When running locally, place your uploaded logo file (IMG-20261224-WA0032.jpg)
   inside your project's /public/ folder so "./IMG-20261224-WA0032.jpg" loads.
   If the file is missing, <BrandLogo /> automatically renders a matching
   metallic brushed-gold SVG fallback with zero broken-image icons.
============================================================================ */
const BRAND_NAME = 'VNTG™';
const BRAND_SUBTITLE = 'Vintage But Next Gen';
const BRAND_MOTTO = 'Elegance, Fashion & Quality';
const BRAND_TAGLINE = 'Building a legacy through fashion.';
const BRAND_LOGO_URL = './IMG-20261224-WA0032.jpg';

const WHATSAPP_NUMBER = '2349137945462';
const WHATSAPP_DISPLAY = '+234 913 794 5462';
const TIKTOK_URL = 'https://www.tiktok.com/@vntgluxury?_r=1&_t=ZS-9CUe6Rq2UHW';
const TIKTOK_HANDLE = '@vntgluxury';

const DEFAULT_PIN = '2026';

// Optional: Add your Firebase details before deploying so ALL visitors
// automatically sync live drops, photo edits, and Sold Out updates.
const DEFAULT_CLOUD_CONFIG = {
  projectId: '',
  apiKey: '',
  enabled: false,
};

const ABOUT_PARAGRAPHS = [
  'VNTG™ is more than a clothing brand; it’s a statement of identity, confidence, and timeless style. Built on the belief that fashion is a reflection of who you are, we bring together quality, elegance, and affordability to redefine men’s fashion.',
  'From everyday essentials to standout pieces, we make dressing well effortless.',
  'VNTG™ Vintage but Next Gen.',
  'Building a legacy through fashion.',
];

const CURRENCIES = {
  NGN: { code: 'NGN', symbol: '₦', rate: 1, label: 'NGN (₦)' },
  USD: { code: 'USD', symbol: '$', rate: 1 / 1550, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rate: 1 / 1680, label: 'EUR (€)' },
};

const STORAGE_KEYS = {
  CART: 'vntg_cart_v4',
  WISHLIST: 'vntg_wishlist_v4',
  CURRENCY: 'vntg_currency_v4',
  PIN: 'vntg_studio_pin_v4',
  CLOUD: 'vntg_cloud_config_v4',
  MEDIA_FALLBACK: 'vntg_media_slots_fallback_v4',
  GALLERY_FALLBACK: 'vntg_galleries_fallback_v4',
  CATALOG_FALLBACK: 'vntg_catalog_fallback_v4',
};

const COLOR_HEX = {
  Black: '#111111',
  Gold: '#D4AF37',
  Ivory: '#F4EFE6',
  Cream: '#EFE6D5',
  Charcoal: '#3B3B3F',
  Navy: '#1B2A4A',
  Olive: '#556041',
  Indigo: '#2D4168',
  Espresso: '#3D261C',
  Stone: '#B8B0A0',
  Silver: '#C7C9CC',
  Burgundy: '#5C1E26',
};

const DEFAULT_EDIT = {
  focalX: 50,
  focalY: 25,
  zoom: 1,
  rotate: 0,
  flipX: false,
  brightness: 100,
  contrast: 100,
  saturate: 100,
  sepia: 0,
  grayscale: 0,
  preset: 'original',
};

const FILTER_PRESETS = [
  { id: 'original', label: 'Original', values: { brightness: 100, contrast: 100, saturate: 100, sepia: 0, grayscale: 0 } },
  { id: 'warm-gold', label: 'Warm Gold', values: { brightness: 104, contrast: 108, saturate: 112, sepia: 18, grayscale: 0 } },
  { id: 'noir', label: 'Obsidian Noir', values: { brightness: 96, contrast: 122, saturate: 0, sepia: 0, grayscale: 100 } },
  { id: 'vintage', label: 'Vintage Fade', values: { brightness: 105, contrast: 92, saturate: 82, sepia: 22, grayscale: 0 } },
  { id: 'crisp', label: 'Crisp Studio', values: { brightness: 106, contrast: 112, saturate: 106, sepia: 0, grayscale: 0 } },
  { id: 'moody', label: 'Moody Editorial', values: { brightness: 90, contrast: 118, saturate: 88, sepia: 8, grayscale: 0 } },
];

/* ============================================================================
   2. VERIFIED MENSWEAR & PRODUCT-ONLY PHOTOGRAPHY
   Strictly men's fashion models and product photography (zero women models).
   Every image can also be replaced, cropped, or filtered inside the hidden
   Backdoor Admin CMS.
============================================================================ */
const VERIFIED_PHOTOS = {
  heroMan: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1800&q=85',
  editorialMan1: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85',
  editorialMan2: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=85',
  editorialMan3: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=85',
  editorialMan4: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85',
  editorialMan5: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
  denim1: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=85',
  denim2: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=1200&q=85',
  denim3: 'https://images.unsplash.com/photo-1518555743503-6ae9ce0395b2?auto=format&fit=crop&w=1200&q=85',
  polo1: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=1200&q=85',
  polo2: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1200&q=85',
  polo3: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1200&q=85',
  teeBlack: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1200&q=85',
  teeWhite: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85',
  teeWash: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1200&q=85',
  watchGold: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=85',
  watchChrono: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=85',
  watchNoir: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1200&q=85',
  shoeSneaker1: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85',
  shoeSneaker2: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=85',
  shoeSneaker3: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=85',
  shoeBoot: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=1200&q=85',
  shoeBoot2: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1200&q=85',
  shoeLoafer: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1200&q=85',
  jacketLeather: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85',
  jacketVarsity: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=85',
  jacketWool: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
};

const SITE_SLOTS_DEFAULT = {
  'brand.logo': {
    label: 'Brand Logo (Header & Footer)',
    src: BRAND_LOGO_URL,
    edit: { ...DEFAULT_EDIT, focalY: 50 },
  },
  'hero.main': {
    label: 'Home Hero Banner (Menswear Editorial)',
    src: VERIFIED_PHOTOS.heroMan,
    edit: { ...DEFAULT_EDIT, focalY: 18 },
  },
  'about.editorial': {
    label: 'About VNTG™ Editorial Portrait',
    src: VERIFIED_PHOTOS.editorialMan1,
    edit: { ...DEFAULT_EDIT, focalY: 20 },
  },
  'lookbook.one': {
    label: 'Lookbook Card 1 — Tailored Street',
    src: VERIFIED_PHOTOS.editorialMan2,
    edit: { ...DEFAULT_EDIT, focalY: 20 },
  },
  'lookbook.two': {
    label: 'Lookbook Card 2 — Leather & Gold',
    src: VERIFIED_PHOTOS.jacketLeather,
    edit: { ...DEFAULT_EDIT, focalY: 30 },
  },
  'lookbook.three': {
    label: 'Lookbook Card 3 — Legacy Timepiece',
    src: VERIFIED_PHOTOS.watchChrono,
    edit: { ...DEFAULT_EDIT, focalY: 50 },
  },
  'tiktok.banner': {
    label: 'TikTok @vntgluxury Community Banner',
    src: VERIFIED_PHOTOS.editorialMan3,
    edit: { ...DEFAULT_EDIT, focalY: 22 },
  },
};

/* ============================================================================
   3. COLLECTIONS (EXACTLY 6) & DEFAULT PRODUCT CATALOG (18 PIECES)
============================================================================ */
const COLLECTIONS = [
  {
    id: 'baggy-jeans',
    name: 'Baggy Jeans',
    tagline: 'Heavyweight vintage-washed denim engineered with generous architectural drape.',
    sizes: ['30', '32', '34', '36', '38'],
    slotKey: 'collection.baggy-jeans',
    image: VERIFIED_PHOTOS.denim1,
  },
  {
    id: 'outerwear-polos',
    name: 'Outerwear Polos',
    tagline: 'Structured knit and suede-trim polos crafted to layer cleanly or stand alone.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    slotKey: 'collection.outerwear-polos',
    image: VERIFIED_PHOTOS.polo1,
  },
  {
    id: 't-shirts',
    name: 'T-Shirts',
    tagline: 'Boxy heavyweight combed cotton tees with refined drape and subtle vintage washes.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    slotKey: 'collection.t-shirts',
    image: VERIFIED_PHOTOS.teeBlack,
  },
  {
    id: 'wristwatches',
    name: 'Wristwatches',
    tagline: 'Brushed gold, skeleton mechanical, and matte obsidian statement timepieces.',
    sizes: ['40mm', '42mm', '44mm'],
    slotKey: 'collection.wristwatches',
    image: VERIFIED_PHOTOS.watchChrono,
  },
  {
    id: 'footwear',
    name: 'Footwear',
    tagline: 'Retro leather low-tops, suede Chelsea boots, and sculpted penny loafers.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    slotKey: 'collection.footwear',
    image: VERIFIED_PHOTOS.shoeSneaker1,
  },
  {
    id: 'jackets',
    name: 'Jackets',
    tagline: 'Distressed leather bombers, gold-zip varsity silhouettes, and wool cropped cuts.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    slotKey: 'collection.jackets',
    image: VERIFIED_PHOTOS.jacketLeather,
  },
];

const COLLECTION_MAP = Object.fromEntries(COLLECTIONS.map((c) => [c.id, c]));

/* ============================================================================
   4. SAFE STORAGE, INDEXEDDB v2, CLOUD REST SYNC & UTILITY HELPERS
============================================================================ */
const safeStorage = {
  get(key, fallback = null) {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return fallback;
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return false;
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  },
  remove(key) {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return false;
      window.localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  },
};

const safeCopyText = async (text) => {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {
    // Fallback below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch (e) {
    return false;
  }
};

const DB_NAME = 'vntg_media_studio_db';
const DB_VERSION = 2;
const STORE_SLOTS = 'slots';
const STORE_GALLERIES = 'galleries';
const STORE_CATALOG = 'catalog';

const openMediaDB = () =>
  new Promise((resolve) => {
    try {
      if (typeof window === 'undefined' || !window.indexedDB) {
        resolve(null);
        return;
      }
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        try {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_SLOTS)) db.createObjectStore(STORE_SLOTS);
          if (!db.objectStoreNames.contains(STORE_GALLERIES)) db.createObjectStore(STORE_GALLERIES);
          if (!db.objectStoreNames.contains(STORE_CATALOG)) db.createObjectStore(STORE_CATALOG);
        } catch (e) {
          // Ignore upgrade errors
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });

const mediaDB = {
  async loadAll() {
    try {
      const db = await openMediaDB();
      if (!db) {
        return {
          mode: 'memory',
          slots: safeStorage.get(STORAGE_KEYS.MEDIA_FALLBACK, {}) || {},
          galleries: safeStorage.get(STORAGE_KEYS.GALLERY_FALLBACK, {}) || {},
          catalog: safeStorage.get(STORAGE_KEYS.CATALOG_FALLBACK, null),
        };
      }
      const readStore = (storeName) =>
        new Promise((resolve) => {
          try {
            if (!db.objectStoreNames.contains(storeName)) {
              resolve({});
              return;
            }
            const tx = db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const result = {};
            const cursorReq = store.openCursor();
            cursorReq.onsuccess = (ev) => {
              const cursor = ev.target.result;
              if (cursor) {
                result[cursor.key] = cursor.value;
                cursor.continue();
              } else {
                resolve(result);
              }
            };
            cursorReq.onerror = () => resolve({});
          } catch (e) {
            resolve({});
          }
        });
      const [slots, galleries, catalogMap] = await Promise.all([
        readStore(STORE_SLOTS),
        readStore(STORE_GALLERIES),
        readStore(STORE_CATALOG),
      ]);
      db.close();
      return {
        mode: 'indexeddb',
        slots,
        galleries,
        catalog: Array.isArray(catalogMap.products) ? catalogMap.products : null,
      };
    } catch (e) {
      return {
        mode: 'memory',
        slots: safeStorage.get(STORAGE_KEYS.MEDIA_FALLBACK, {}) || {},
        galleries: safeStorage.get(STORAGE_KEYS.GALLERY_FALLBACK, {}) || {},
        catalog: safeStorage.get(STORAGE_KEYS.CATALOG_FALLBACK, null),
      };
    }
  },
  async putEntry(storeName, fallbackKey, key, value) {
    try {
      const db = await openMediaDB();
      if (!db) {
        if (storeName === STORE_CATALOG) {
          if (value === null) safeStorage.remove(fallbackKey);
          else safeStorage.set(fallbackKey, value);
        } else {
          const cur = safeStorage.get(fallbackKey, {}) || {};
          if (value === null) delete cur[key];
          else cur[key] = value;
          safeStorage.set(fallbackKey, cur);
        }
        return true;
      }
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(storeName, 'readwrite');
          const store = tx.objectStore(storeName);
          if (value === null) store.delete(key);
          else store.put(value, key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (e) {
          resolve(false);
        }
      });
      db.close();
      return true;
    } catch (e) {
      return false;
    }
  },
  putSlot(key, value) {
    return this.putEntry(STORE_SLOTS, STORAGE_KEYS.MEDIA_FALLBACK, key, value);
  },
  putGallery(productId, galleryArray) {
    return this.putEntry(STORE_GALLERIES, STORAGE_KEYS.GALLERY_FALLBACK, productId, galleryArray);
  },
  putCatalog(productsArray) {
    return this.putEntry(STORE_CATALOG, STORAGE_KEYS.CATALOG_FALLBACK, 'products', productsArray);
  },
  async clearAll() {
    safeStorage.remove(STORAGE_KEYS.MEDIA_FALLBACK);
    safeStorage.remove(STORAGE_KEYS.GALLERY_FALLBACK);
    safeStorage.remove(STORAGE_KEYS.CATALOG_FALLBACK);
    try {
      const db = await openMediaDB();
      if (!db) return true;
      await new Promise((resolve) => {
        try {
          const stores = [STORE_SLOTS, STORE_GALLERIES, STORE_CATALOG].filter((s) =>
            db.objectStoreNames.contains(s)
          );
          if (stores.length === 0) {
            resolve(true);
            return;
          }
          const tx = db.transaction(stores, 'readwrite');
          stores.forEach((s) => tx.objectStore(s).clear());
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (e) {
          resolve(false);
        }
      });
      db.close();
      return true;
    } catch (e) {
      return false;
    }
  },
};

/* Optional Zero-SDK Firestore REST Sync helpers */
const firestoreRest = {
  buildDocUrl(config, collection, docId) {
    const project = encodeURIComponent(String(config.projectId || '').trim());
    const col = encodeURIComponent(collection);
    const id = encodeURIComponent(String(docId).replace(/[^a-zA-Z0-9._-]/g, '_'));
    const keyPart = config.apiKey ? `?key=${encodeURIComponent(config.apiKey.trim())}` : '';
    return `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/${col}/${id}${keyPart}`;
  },
  async pushBundle(config, slots, galleries, catalog = null) {
    if (!config || !config.projectId) return false;
    const url = this.buildDocUrl(config, 'vntg_media_public', 'state_v1');
    const fields = {
      updatedAt: { stringValue: new Date().toISOString() },
      slotsJson: { stringValue: JSON.stringify(slots || {}) },
      galleriesJson: { stringValue: JSON.stringify(galleries || {}) },
    };
    if (Array.isArray(catalog)) {
      fields.catalogJson = { stringValue: JSON.stringify(catalog) };
    }
    const res = await fetch(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields }),
    });
    if (!res.ok) throw new Error(`Cloud sync failed (${res.status})`);
    return true;
  },
  async pullBundle(config) {
    if (!config || !config.projectId) return null;
    const url = this.buildDocUrl(config, 'vntg_media_public', 'state_v1');
    const res = await fetch(url);
    if (res.status === 404) return { slots: {}, galleries: {}, catalog: null };
    if (!res.ok) throw new Error(`Cloud pull failed (${res.status})`);
    const data = await res.json();
    const fields = data && data.fields ? data.fields : {};
    return {
      slots: fields.slotsJson && fields.slotsJson.stringValue ? JSON.parse(fields.slotsJson.stringValue) : {},
      galleries: fields.galleriesJson && fields.galleriesJson.stringValue ? JSON.parse(fields.galleriesJson.stringValue) : {},
      catalog: fields.catalogJson && fields.catalogJson.stringValue ? JSON.parse(fields.catalogJson.stringValue) : null,
    };
  },
};

const formatPrice = (priceNgn, currencyCode = 'NGN') => {
  const cur = CURRENCIES[currencyCode] || CURRENCIES.NGN;
  const converted = (Number(priceNgn) || 0) * cur.rate;
  if (cur.code === 'NGN') {
    return `${cur.symbol}${Math.round(converted).toLocaleString('en-NG')}`;
  }
  return `${cur.symbol}${converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const getWhatsAppUrl = (message = '') =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

const buildWhatsAppOrderMessage = ({ items, customer, totalFormatted, currencyCode }) => {
  const lines = [];
  lines.push(`Hello ${BRAND_NAME}! I would like to place an order:`);
  lines.push('');

  if (customer && (customer.fullName || customer.phone || customer.address || customer.city)) {
    lines.push('*CUSTOMER DETAILS*');
    if (customer.fullName) lines.push(`Name: ${customer.fullName}`);
    if (customer.phone) lines.push(`Phone: ${customer.phone}`);
    if (customer.city) lines.push(`State / City: ${customer.city}`);
    if (customer.address) lines.push(`Address: ${customer.address}`);
    if (customer.notes) lines.push(`Notes: ${customer.notes}`);
    lines.push('');
  }

  lines.push('*ORDER ITEMS*');
  items.forEach((item, idx) => {
    const unit = formatPrice(item.priceNgn, currencyCode);
    const lineSub = formatPrice(item.priceNgn * item.qty, currencyCode);
    lines.push(`${idx + 1}. ${item.name} (${item.collectionName})`);
    lines.push(`   Size: ${item.size} | Color: ${item.color} | Qty: ${item.qty} | Unit: ${unit} | Subtotal: ${lineSub}`);
  });

  lines.push('');
  lines.push(`*Order Total:* ${totalFormatted} (${currencyCode})`);
  lines.push('');
  lines.push('Please confirm availability and delivery fee. Thank you!');
  return lines.join('\n');
};

const buildWhatsAppRestockMessage = ({ product, size, color }) =>
  [
    `Hello ${BRAND_NAME}! I noticed *${product.name}* (${product.collectionName}) is currently marked Sold Out.`,
    size || color ? `Preferred option — Size: ${size || 'Any'} | Color: ${color || 'Any'}` : '',
    'Please let me know when it will be restocked. Thank you!',
  ]
    .filter(Boolean)
    .join('\n');

const createSlug = (text, fallback = 'piece') => {
  const cleaned = String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || `${fallback}-${Date.now().toString(36)}`;
};

const normalizeProduct = (raw) => {
  const col = COLLECTION_MAP[raw?.collection] || COLLECTIONS[0];
  const validStatus = ['in_stock', 'low_stock', 'sold_out'].includes(raw?.stockStatus)
    ? raw.stockStatus
    : 'in_stock';
  const images =
    Array.isArray(raw?.images) && raw.images.filter(Boolean).length > 0
      ? raw.images.filter(Boolean)
      : [col.image];
  return {
    id: String(raw?.id || `prod_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`),
    slug: String(raw?.slug || createSlug(raw?.name)),
    name: String(raw?.name || 'Untitled Piece').trim(),
    collection: col.id,
    collectionName: col.name,
    priceNgn: Math.max(0, Number(raw?.priceNgn) || 0),
    badge: String(raw?.badge || '').trim(),
    featured: Boolean(raw?.featured),
    stockStatus: validStatus,
    visible: raw?.visible !== false,
    rating: Math.min(5, Math.max(1, Number(raw?.rating) || 5.0)),
    reviewCount: Math.max(0, Number(raw?.reviewCount) || 0),
    sizes:
      Array.isArray(raw?.sizes) && raw.sizes.length > 0
        ? raw.sizes.map((s) => String(s).trim()).filter(Boolean)
        : [...col.sizes],
    colors:
      Array.isArray(raw?.colors) && raw.colors.length > 0
        ? raw.colors.map((c) => String(c).trim()).filter(Boolean)
        : ['Black'],
    fabric: String(raw?.fabric || 'Premium curated fabric').trim(),
    fit: String(raw?.fit || 'Signature VNTG™ Fit').trim(),
    description: String(raw?.description || 'Crafted for identity, confidence, and timeless style.').trim(),
    images,
  };
};

const compressImageFile = (file, maxDim = 1280, quality = 0.84) =>
  new Promise((resolve, reject) => {
    try {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('File read error'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Image decode error'));
        img.onload = () => {
          try {
            let { width, height } = img;
            if (width > maxDim || height > maxDim) {
              const ratio = Math.min(maxDim / width, maxDim / height);
              width = Math.round(width * ratio);
              height = Math.round(height * ratio);
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL('image/jpeg', quality));
          } catch (e) {
            resolve(String(reader.result));
          }
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    } catch (e) {
      reject(e);
    }
  });

const buildCssFilter = (edit) => {
  const e = { ...DEFAULT_EDIT, ...(edit || {}) };
  return `brightness(${e.brightness}%) contrast(${e.contrast}%) saturate(${e.saturate}%) sepia(${e.sepia}%) grayscale(${e.grayscale}%)`;
};

const buildImageTransform = (edit) => {
  const e = { ...DEFAULT_EDIT, ...(edit || {}) };
  const scaleX = e.flipX ? -e.zoom : e.zoom;
  const scaleY = e.zoom;
  return `rotate(${e.rotate}deg) scale(${scaleX}, ${scaleY})`;
};

const DEFAULT_PRODUCTS = [
  /* --- BAGGY JEANS (3) --- */
  {
    id: 'bj-01',
    slug: 'obsidian-raw-baggy-jeans',
    name: 'Obsidian Raw Baggy Jeans',
    collection: 'baggy-jeans',
    collectionName: 'Baggy Jeans',
    priceNgn: 65000,
    badge: 'Best Seller',
    featured: true,
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 48,
    sizes: ['30', '32', '34', '36', '38'],
    colors: ['Black', 'Charcoal', 'Indigo'],
    fabric: '14.5oz Raw Selvedge Cotton Denim',
    fit: 'Wide Baggy · Mid-to-Low Rise',
    description: 'Cut from crisp 14.5oz obsidian denim with double-needle gold interior stitching, custom antique-gold hardware, and an effortless stack over boots or low-top sneakers.',
    images: [VERIFIED_PHOTOS.denim1, VERIFIED_PHOTOS.denim2, VERIFIED_PHOTOS.denim3],
  },
  {
    id: 'bj-02',
    slug: 'vintage-washed-wide-leg-denim',
    name: 'Vintage Washed Wide-Leg Denim',
    collection: 'baggy-jeans',
    collectionName: 'Baggy Jeans',
    priceNgn: 72000,
    badge: 'New Drop',
    featured: false,
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 31,
    sizes: ['30', '32', '34', '36', '38'],
    colors: ['Indigo', 'Stone', 'Charcoal'],
    fabric: '13.8oz Stone-Washed Japanese Twill',
    fit: 'Relaxed Wide Leg',
    description: 'Hand-finished enzyme wash delivering authentic archival fades without sacrificing structure. Tailored through the waist with a generous drape to the hem.',
    images: [VERIFIED_PHOTOS.denim2, VERIFIED_PHOTOS.denim3, VERIFIED_PHOTOS.denim1],
  },
  {
    id: 'bj-03',
    slug: 'heritage-indigo-loose-fit-jeans',
    name: 'Heritage Indigo Loose-Fit Jeans',
    collection: 'baggy-jeans',
    collectionName: 'Baggy Jeans',
    priceNgn: 58000,
    badge: 'Core Essential',
    featured: false,
    stockStatus: 'low_stock',
    rating: 4.7,
    reviewCount: 24,
    sizes: ['30', '32', '34', '36', '38'],
    colors: ['Indigo', 'Navy', 'Black'],
    fabric: '14oz Rigid Cotton Denim',
    fit: 'Classic Loose Straight',
    description: 'Everyday luxury denim rooted in 90s silhouettes and refined for the next generation. Deep indigo dye develops personal character with every wear.',
    images: [VERIFIED_PHOTOS.denim3, VERIFIED_PHOTOS.denim1, VERIFIED_PHOTOS.denim2],
  },

  /* --- OUTERWEAR POLOS (3) --- */
  {
    id: 'op-01',
    slug: 'heavy-knit-zip-outerwear-polo',
    name: 'Heavy Knit Zip Outerwear Polo',
    collection: 'outerwear-polos',
    collectionName: 'Outerwear Polos',
    priceNgn: 58000,
    badge: 'Signature',
    featured: true,
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 39,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Ivory', 'Olive'],
    fabric: '420gsm Interlock Merino-Cotton Knit',
    fit: 'Structured Boxy Fit',
    description: 'A refined hybrid between a luxury knit polo and a lightweight overshirt. Finished with a brushed-gold half-zip collar and weighted rib cuffs.',
    images: [VERIFIED_PHOTOS.polo1, VERIFIED_PHOTOS.polo2, VERIFIED_PHOTOS.editorialMan1],
  },
  {
    id: 'op-02',
    slug: 'suede-trim-quarter-zip-polo',
    name: 'Suede-Trim Quarter-Zip Polo',
    collection: 'outerwear-polos',
    collectionName: 'Outerwear Polos',
    priceNgn: 66000,
    badge: 'Limited',
    featured: false,
    stockStatus: 'low_stock',
    rating: 4.9,
    reviewCount: 22,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Espresso', 'Black', 'Navy'],
    fabric: 'Heavy Piqué Cotton with Micro-Suede Trim',
    fit: 'Tailored Relaxed',
    description: 'Elevated evening polo detailed with tonal suede placket accents and antique gold zipper pull. Designed to move effortlessly from smart casual to late nights.',
    images: [VERIFIED_PHOTOS.polo2, VERIFIED_PHOTOS.polo3, VERIFIED_PHOTOS.editorialMan4],
  },
  {
    id: 'op-03',
    slug: 'textured-cream-long-sleeve-polo',
    name: 'Textured Cream Long-Sleeve Polo',
    collection: 'outerwear-polos',
    collectionName: 'Outerwear Polos',
    priceNgn: 49000,
    badge: 'Editorial',
    featured: false,
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 19,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Cream', 'Ivory', 'Charcoal'],
    fabric: '360gsm Waffle-Stitch Cotton',
    fit: 'Relaxed Dropped Shoulder',
    description: 'Breathable tactile knit built for effortless monochrome dressing. Open Johnny collar frames subtle chains and layered jackets with zero bulk.',
    images: [VERIFIED_PHOTOS.polo3, VERIFIED_PHOTOS.polo1, VERIFIED_PHOTOS.editorialMan5],
  },

  /* --- T-SHIRTS (3) --- */
  {
    id: 'ts-01',
    slug: 'boxy-heavyweight-obsidian-tee',
    name: 'Boxy Heavyweight Obsidian Tee',
    collection: 't-shirts',
    collectionName: 'T-Shirts',
    priceNgn: 32000,
    badge: 'Best Seller',
    featured: true,
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 64,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Ivory', 'Charcoal'],
    fabric: '310gsm Combed Organic Cotton',
    fit: 'Boxy Drop Shoulder',
    description: 'The foundation of every VNTG™ wardrobe. Dense 310gsm jersey holds its architectural shoulder line wash after wash with a thick mock-ribbed neckline.',
    images: [VERIFIED_PHOTOS.teeBlack, VERIFIED_PHOTOS.teeWhite, VERIFIED_PHOTOS.heroMan],
  },
  {
    id: 'ts-02',
    slug: 'vintage-acid-wash-graphic-tee',
    name: 'Vintage Acid-Wash Graphic Tee',
    collection: 't-shirts',
    collectionName: 'T-Shirts',
    priceNgn: 38000,
    badge: 'New Drop',
    featured: false,
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 35,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Charcoal', 'Black', 'Stone'],
    fabric: '290gsm Pigment-Dyed Cotton',
    fit: 'Oversized Vintage',
    description: 'Softly faded charcoal jersey treated for a lived-in archival drape and subtle tonal back statement. Pairs directly with wide-leg denim.',
    images: [VERIFIED_PHOTOS.teeWash, VERIFIED_PHOTOS.teeBlack, VERIFIED_PHOTOS.editorialMan2],
  },
  {
    id: 'ts-03',
    slug: 'gold-emblem-minimalist-tee',
    name: 'Gold-Emblem Minimalist Tee',
    collection: 't-shirts',
    collectionName: 'T-Shirts',
    priceNgn: 29500,
    badge: 'Essential',
    featured: false,
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 41,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Ivory', 'Black', 'Gold'],
    fabric: '280gsm Compact Mercerized Cotton',
    fit: 'Clean Boxy Fit',
    description: 'Quiet confidence in pure cotton. Finished with a subtle metallic-gold VNTG™ chest emblem and silky mercerized hand feel.',
    images: [VERIFIED_PHOTOS.teeWhite, VERIFIED_PHOTOS.teeWash, VERIFIED_PHOTOS.editorialMan3],
  },

  /* --- WRISTWATCHES (3) --- */
  {
    id: 'ww-01',
    slug: 'sovereign-gold-black-skeleton-watch',
    name: 'Sovereign Gold & Black Skeleton Watch',
    collection: 'wristwatches',
    collectionName: 'Wristwatches',
    priceNgn: 165000,
    badge: 'Luxury Icon',
    featured: true,
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 29,
    sizes: ['40mm', '42mm', '44mm'],
    colors: ['Gold', 'Black', 'Silver'],
    fabric: '316L PVD Gold Steel · Sapphire Glass',
    fit: 'Automatic Mechanical · 5 ATM',
    description: 'Exposed skeleton movement framed in brushed 18k-gold-tone bezel and matte obsidian case. Built as an heirloom statement piece for confident wrists.',
    images: [VERIFIED_PHOTOS.watchChrono, VERIFIED_PHOTOS.watchGold, VERIFIED_PHOTOS.watchNoir],
  },
  {
    id: 'ww-02',
    slug: 'brushed-gold-heritage-chronograph',
    name: 'Brushed Gold Heritage Chronograph',
    collection: 'wristwatches',
    collectionName: 'Wristwatches',
    priceNgn: 138000,
    badge: 'Limited',
    featured: false,
    stockStatus: 'low_stock',
    rating: 4.9,
    reviewCount: 18,
    sizes: ['40mm', '42mm'],
    colors: ['Gold', 'Espresso', 'Black'],
    fabric: 'Brushed Stainless Steel · Leather Strap',
    fit: 'Precision Quartz Chrono · 5 ATM',
    description: 'Classic triple-subdial silhouette with luminous gold baton indices and quick-release stitched strap. Balanced vintage elegance for formal or street looks.',
    images: [VERIFIED_PHOTOS.watchGold, VERIFIED_PHOTOS.watchNoir, VERIFIED_PHOTOS.watchChrono],
  },
  {
    id: 'ww-03',
    slug: 'matte-noir-minimalist-timepiece',
    name: 'Matte Noir Minimalist Timepiece',
    collection: 'wristwatches',
    collectionName: 'Wristwatches',
    priceNgn: 78000,
    badge: 'Everyday Luxe',
    featured: false,
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 33,
    sizes: ['40mm', '42mm'],
    colors: ['Black', 'Silver', 'Gold'],
    fabric: 'Matte Alloy Case · Mineral Crystal',
    fit: 'Slim 8.2mm Profile',
    description: 'Stealthy matte dial accented with crisp metallic gold hands. Lightweight enough for daily wear, sharp enough to command any boardroom.',
    images: [VERIFIED_PHOTOS.watchNoir, VERIFIED_PHOTOS.watchChrono, VERIFIED_PHOTOS.watchGold],
  },

  /* --- FOOTWEAR (3) --- */
  {
    id: 'fw-01',
    slug: 'retro-leather-low-top-sneakers',
    name: 'Retro Leather Low-Top Sneakers',
    collection: 'footwear',
    collectionName: 'Footwear',
    priceNgn: 92000,
    badge: 'Best Seller',
    featured: true,
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 44,
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['Ivory', 'Black', 'Stone'],
    fabric: 'Full-Grain Calfskin & Stitched Cupsole',
    fit: 'True to Size · Cushioned Footbed',
    description: 'Clean heritage court proportions upgraded with supple leather lining, waxed flat laces, and a durable tonal rubber outsole built for all-day movement.',
    images: [VERIFIED_PHOTOS.shoeSneaker1, VERIFIED_PHOTOS.shoeSneaker2, VERIFIED_PHOTOS.shoeSneaker3],
  },
  {
    id: 'fw-02',
    slug: 'espresso-suede-chelsea-boots',
    name: 'Espresso Suede Chelsea Boots',
    collection: 'footwear',
    collectionName: 'Footwear',
    priceNgn: 118000,
    badge: 'Signature',
    featured: false,
    stockStatus: 'in_stock',
    rating: 4.9,
    reviewCount: 27,
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['Espresso', 'Black', 'Stone'],
    fabric: 'Water-Resistant Leather & Stacked Sole',
    fit: 'Sleek Almond Toe · True to Size',
    description: 'Sculpted silhouette designed to peek crisply beneath baggy denim or tailored wool trousers. Elastic side gussets ensure effortless slip-on elegance.',
    images: [VERIFIED_PHOTOS.shoeBoot, VERIFIED_PHOTOS.shoeBoot2, VERIFIED_PHOTOS.shoeLoafer],
  },
  {
    id: 'fw-03',
    slug: 'classic-noir-penny-loafers',
    name: 'Classic Noir Penny Loafers',
    collection: 'footwear',
    collectionName: 'Footwear',
    priceNgn: 86000,
    badge: 'Heritage',
    featured: false,
    stockStatus: 'sold_out',
    rating: 4.8,
    reviewCount: 23,
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['Black', 'Espresso', 'Burgundy'],
    fabric: 'Polished Box Leather · Blake Stitched',
    fit: 'Classic Rounded Apron Toe',
    description: 'Timeless hand-finished dress loafers bridging vintage tailoring and next-gen street styling with subtle gold insole branding.',
    images: [VERIFIED_PHOTOS.shoeLoafer, VERIFIED_PHOTOS.shoeBoot, VERIFIED_PHOTOS.shoeSneaker1],
  },

  /* --- JACKETS (3) --- */
  {
    id: 'jk-01',
    slug: 'vintage-distressed-leather-bomber',
    name: 'Vintage Distressed Leather Bomber',
    collection: 'jackets',
    collectionName: 'Jackets',
    priceNgn: 142000,
    badge: 'Flagship Drop',
    featured: true,
    stockStatus: 'in_stock',
    rating: 5.0,
    reviewCount: 37,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Espresso', 'Olive'],
    fabric: 'Heavyweight Full-Grain Leather · Satin Lining',
    fit: 'Cropped Boxy Bomber',
    description: 'Our undisputed centerpiece jacket. Softly pebbled leather accented with brushed antique-gold zippers, storm collar snap, and quilted internal pocket.',
    images: [VERIFIED_PHOTOS.jacketLeather, VERIFIED_PHOTOS.jacketVarsity, VERIFIED_PHOTOS.editorialMan2],
  },
  {
    id: 'jk-02',
    slug: 'obsidian-gold-zip-varsity-jacket',
    name: 'Obsidian Gold-Zip Varsity Jacket',
    collection: 'jackets',
    collectionName: 'Jackets',
    priceNgn: 112000,
    badge: 'Limited',
    featured: false,
    stockStatus: 'low_stock',
    rating: 4.9,
    reviewCount: 26,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Charcoal'],
    fabric: 'Heavy Cotton-Wool Twill · Vegan Leather Trim',
    fit: 'Relaxed Varsity Cut',
    description: 'Next-gen collegiate tailoring reimagined in monochrome obsidian with metallic-gold hardware and rib-knit collar stripes.',
    images: [VERIFIED_PHOTOS.jacketVarsity, VERIFIED_PHOTOS.jacketWool, VERIFIED_PHOTOS.heroMan],
  },
  {
    id: 'jk-03',
    slug: 'structured-wool-cropped-jacket',
    name: 'Structured Wool Cropped Jacket',
    collection: 'jackets',
    collectionName: 'Jackets',
    priceNgn: 98000,
    badge: 'Editorial',
    featured: false,
    stockStatus: 'in_stock',
    rating: 4.8,
    reviewCount: 21,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Charcoal', 'Black', 'Stone'],
    fabric: '540gsm Brushed Wool-Blend Melton',
    fit: 'Cropped Architectural',
    description: 'Minimalist boxy jacket with concealed placket and clean shirt collar. Built to frame wide-leg jeans with balanced modern proportions.',
    images: [VERIFIED_PHOTOS.jacketWool, VERIFIED_PHOTOS.editorialMan1, VERIFIED_PHOTOS.editorialMan4],
  },
].map(normalizeProduct);

/* ============================================================================
   5. ERROR BOUNDARY (Prevents white-screen crashes & offers recovery)
============================================================================ */
class StoreErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error.' };
  }
  componentDidCatch(error) {
    if (typeof console !== 'undefined' && console.error) {
      console.error('VNTGStore ErrorBoundary:', error);
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0A0A] text-[#FAF8F4] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#141414] border border-[#D4AF37]/40 rounded-2xl p-8 text-center space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#D4AF37]">
              {BRAND_NAME} Recovery
            </p>
            <h1 className="text-2xl font-semibold">Something interrupted the display</h1>
            <p className="text-sm text-[#B8B2A6]">{this.state.message}</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="flex-1 py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0A0A]"
                style={{ background: 'linear-gradient(135deg, #BF953F 0%, #FCF6BA 35%, #D4AF37 65%, #AA771C 100%)' }}
              >
                Reload Store
              </button>
              <button
                type="button"
                onClick={async () => {
                  await mediaDB.clearAll();
                  window.location.reload();
                }}
                className="flex-1 py-3 rounded-xl border border-white/20 text-xs font-semibold text-[#E8E2D6]"
              >
                Reset Local Edits
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ============================================================================
   6. STORE CONTEXT (Cart, Wishlist, Currency, Toasts)
============================================================================ */
const StoreContext = createContext(null);

const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
};

const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.CART, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.WISHLIST, []);
    return Array.isArray(saved) ? saved : [];
  });
  const [currency, setCurrency] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.CURRENCY, 'NGN');
    return CURRENCIES[saved] ? saved : 'NGN';
  });
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    safeStorage.set(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    safeStorage.set(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  useEffect(() => {
    safeStorage.set(STORAGE_KEYS.CURRENCY, currency);
  }, [currency]);

  const addToast = useCallback((message, tone = 'gold') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product, size, color, qty = 1) => {
      if (!product || product.stockStatus === 'sold_out') {
        addToast('This item is currently sold out.', 'error');
        return;
      }
      const chosenSize = size || product.sizes[0] || 'OS';
      const chosenColor = color || product.colors[0] || 'Black';
      const key = `${product.id}__${chosenSize}__${chosenColor}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + qty } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            collectionName: product.collectionName,
            priceNgn: product.priceNgn,
            size: chosenSize,
            color: chosenColor,
            qty,
          },
        ];
      });
      addToast(`Added ${product.name} to your bag.`);
    },
    [addToast]
  );

  const updateCartQty = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId, productName = 'item') => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        addToast(exists ? `Removed ${productName} from saved.` : `Saved ${productName}.`, exists ? 'muted' : 'gold');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [addToast]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);
  const cartTotalNgn = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceNgn * item.qty, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      currency,
      setCurrency,
      toasts,
      addToast,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      cartCount,
      cartTotalNgn,
    }),
    [
      cart,
      wishlist,
      currency,
      toasts,
      addToast,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      cartCount,
      cartTotalNgn,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

/* ============================================================================
   7. PRIVATE BACKDOOR ADMIN CMS & MEDIA STUDIO CONTEXT
   Stores full product catalog (add/edit/remove/sold-out/hide), site banners,
   brand logo, and multi-photo galleries inside IndexedDB v2 + BroadcastChannel
   + JSON Backup/Restore + Optional zero-SDK Firebase Firestore REST Cloud Sync.
============================================================================ */
const MediaContext = createContext(null);

const useMedia = () => {
  const ctx = useContext(MediaContext);
  if (!ctx) throw new Error('useMedia must be used inside MediaProvider');
  return ctx;
};

const MediaProvider = ({ children }) => {
  const { addToast } = useStore();
  const [catalogProducts, setCatalogProducts] = useState(DEFAULT_PRODUCTS);
  const [hasCustomCatalog, setHasCustomCatalog] = useState(false);
  const [slotOverrides, setSlotOverrides] = useState({});
  const [galleryOverrides, setGalleryOverrides] = useState({});
  const [storageMode, setStorageMode] = useState('loading');
  const [syncStatus, setSyncStatus] = useState('idle');
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  const [unlocked, setUnlocked] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [accessModalOpen, setAccessModalOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioInitialTab, setStudioInitialTab] = useState('products');
  const [studioFocusProductId, setStudioFocusProductId] = useState(null);
  const [editorTarget, setEditorTarget] = useState(null);

  const [ownerPin, setOwnerPin] = useState(() =>
    String(safeStorage.get(STORAGE_KEYS.PIN, DEFAULT_PIN) || DEFAULT_PIN)
  );
  const [cloudConfig, setCloudConfig] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.CLOUD, null);
    if (saved && saved.projectId) return saved;
    return DEFAULT_CLOUD_CONFIG;
  });

  const cloudRef = useRef(cloudConfig);
  useEffect(() => {
    cloudRef.current = cloudConfig;
  }, [cloudConfig]);

  const bcRef = useRef(null);

  const broadcastUpdate = useCallback(() => {
    try {
      if (bcRef.current) bcRef.current.postMessage({ type: 'VNTG_MEDIA_UPDATED', ts: Date.now() });
    } catch (e) {
      // Ignore
    }
  }, []);

  const hydrateLocal = useCallback(async () => {
    const loaded = await mediaDB.loadAll();
    setSlotOverrides(loaded.slots || {});
    setGalleryOverrides(loaded.galleries || {});
    if (Array.isArray(loaded.catalog)) {
      setCatalogProducts(loaded.catalog.map(normalizeProduct));
      setHasCustomCatalog(true);
    } else {
      setCatalogProducts(DEFAULT_PRODUCTS);
      setHasCustomCatalog(false);
    }
    const cfg = cloudRef.current;
    setStorageMode(cfg && cfg.enabled && cfg.projectId ? 'cloud' : loaded.mode);
  }, []);

  useEffect(() => {
    let cancelled = false;
    hydrateLocal().then(() => {
      if (cancelled) return;
      const cfg = cloudRef.current;
      if (cfg && cfg.enabled && cfg.projectId) {
        setSyncStatus('syncing');
        firestoreRest
          .pullBundle(cfg)
          .then(async (remote) => {
            if (cancelled || !remote) return;
            const hasSlots = remote.slots && Object.keys(remote.slots).length > 0;
            const hasGalleries = remote.galleries && Object.keys(remote.galleries).length > 0;
            const hasCatalog = Array.isArray(remote.catalog) && remote.catalog.length > 0;
            if (hasSlots) {
              setSlotOverrides(remote.slots);
              for (const [k, v] of Object.entries(remote.slots)) await mediaDB.putSlot(k, v);
            }
            if (hasGalleries) {
              setGalleryOverrides(remote.galleries);
              for (const [k, v] of Object.entries(remote.galleries)) await mediaDB.putGallery(k, v);
            }
            if (hasCatalog) {
              const norm = remote.catalog.map(normalizeProduct);
              setCatalogProducts(norm);
              setHasCustomCatalog(true);
              await mediaDB.putCatalog(norm);
            }
            setSyncStatus('synced');
            setLastSyncedAt(new Date().toISOString());
          })
          .catch(() => {
            if (!cancelled) setSyncStatus('error');
          });
      }
    });
    try {
      if (typeof window !== 'undefined' && typeof window.BroadcastChannel === 'function') {
        const ch = new window.BroadcastChannel('vntg_media_sync');
        ch.onmessage = (ev) => {
          if (ev && ev.data && ev.data.type === 'VNTG_MEDIA_UPDATED') {
            hydrateLocal();
          }
        };
        bcRef.current = ch;
      }
    } catch (e) {
      // BroadcastChannel unavailable
    }
    return () => {
      cancelled = true;
      try {
        if (bcRef.current) bcRef.current.close();
      } catch (e) {
        // Ignore
      }
    };
  }, [hydrateLocal]);

  const visibleProducts = useMemo(
    () => catalogProducts.filter((p) => p.visible !== false),
    [catalogProducts]
  );

  const getDefaultSlot = useCallback((slotKey) => {
    if (SITE_SLOTS_DEFAULT[slotKey]) return SITE_SLOTS_DEFAULT[slotKey];
    if (slotKey.startsWith('collection.')) {
      const colId = slotKey.replace('collection.', '');
      const col = COLLECTION_MAP[colId];
      if (col) return { label: `${col.name} Collection Cover`, src: col.image, edit: { ...DEFAULT_EDIT } };
    }
    return { label: slotKey, src: VERIFIED_PHOTOS.heroMan, edit: { ...DEFAULT_EDIT } };
  }, []);

  const getSlot = useCallback(
    (slotKey) => {
      const def = getDefaultSlot(slotKey);
      const ov = slotOverrides[slotKey];
      if (!ov) return { ...def, isCustom: false };
      return {
        label: def.label,
        src: ov.src || def.src,
        edit: { ...DEFAULT_EDIT, ...(ov.edit || {}) },
        isCustom: true,
        updatedAt: ov.updatedAt || null,
      };
    },
    [getDefaultSlot, slotOverrides]
  );

  const getProductGallery = useCallback(
    (product) => {
      if (!product) return [];
      const custom = galleryOverrides[product.id];
      if (Array.isArray(custom) && custom.length > 0) {
        return custom.map((item, idx) => ({
          id: item.id || `${product.id}_${idx}`,
          src: item.src || (product.images && product.images[0]) || '',
          edit: { ...DEFAULT_EDIT, ...(item.edit || {}) },
          isCustom: true,
        }));
      }
      const baseImages = Array.isArray(product.images) && product.images.length > 0 ? product.images : [''];
      return baseImages.map((src, idx) => ({
        id: `def_${product.id}_${idx}`,
        src,
        edit: { ...DEFAULT_EDIT },
        isCustom: false,
      }));
    },
    [galleryOverrides]
  );

  const pushToCloudIfEnabled = useCallback(
    async (nextSlots, nextGalleries, nextCatalog) => {
      if (!cloudConfig || !cloudConfig.enabled || !cloudConfig.projectId) return;
      try {
        setSyncStatus('syncing');
        await firestoreRest.pushBundle(cloudConfig, nextSlots, nextGalleries, nextCatalog);
        setSyncStatus('synced');
        setLastSyncedAt(new Date().toISOString());
      } catch (e) {
        setSyncStatus('error');
        addToast('Saved locally. Cloud sync could not reach Firebase.', 'muted');
      }
    },
    [cloudConfig, addToast]
  );

  const persistCatalog = useCallback(
    async (nextCatalog, nextGalleries = galleryOverrides, toastMsg = '') => {
      setCatalogProducts(nextCatalog);
      setHasCustomCatalog(true);
      await mediaDB.putCatalog(nextCatalog);
      broadcastUpdate();
      if (toastMsg) addToast(toastMsg);
      pushToCloudIfEnabled(slotOverrides, nextGalleries, nextCatalog);
    },
    [galleryOverrides, slotOverrides, broadcastUpdate, addToast, pushToCloudIfEnabled]
  );

  const addProduct = useCallback(
    async (draftProduct, galleryFrames = null) => {
      const id = `prod_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const baseSlug = createSlug(draftProduct.name, id);
      const uniqueSlug = catalogProducts.some((p) => p.slug === baseSlug)
        ? `${baseSlug}-${id.slice(-4)}`
        : baseSlug;
      const frameUrls =
        Array.isArray(galleryFrames) && galleryFrames.length > 0
          ? galleryFrames.map((f) => f.src).filter(Boolean)
          : draftProduct.images;
      const normalized = normalizeProduct({
        ...draftProduct,
        id,
        slug: uniqueSlug,
        images: frameUrls,
      });

      const nextCatalog = [normalized, ...catalogProducts];
      let nextGalleries = galleryOverrides;
      if (Array.isArray(galleryFrames) && galleryFrames.length > 0) {
        const cleanFrames = galleryFrames.map((f, idx) => ({
          id: f.id || `${id}_${Date.now()}_${idx}`,
          src: f.src,
          edit: { ...DEFAULT_EDIT, ...(f.edit || {}) },
        }));
        nextGalleries = { ...galleryOverrides, [id]: cleanFrames };
        setGalleryOverrides(nextGalleries);
        await mediaDB.putGallery(id, cleanFrames);
      }

      await persistCatalog(nextCatalog, nextGalleries, `Added "${normalized.name}" to your store!`);
      return normalized;
    },
    [catalogProducts, galleryOverrides, persistCatalog]
  );

  const updateProduct = useCallback(
    async (productId, patch, galleryFrames = null) => {
      const nextCatalog = catalogProducts.map((item) => {
        if (item.id !== productId) return item;
        const merged = { ...item, ...patch };
        if (Array.isArray(galleryFrames) && galleryFrames.length > 0) {
          merged.images = galleryFrames.map((f) => f.src).filter(Boolean);
        }
        return normalizeProduct(merged);
      });

      let nextGalleries = galleryOverrides;
      if (Array.isArray(galleryFrames) && galleryFrames.length > 0) {
        const cleanFrames = galleryFrames.map((f, idx) => ({
          id: f.id || `${productId}_${Date.now()}_${idx}`,
          src: f.src,
          edit: { ...DEFAULT_EDIT, ...(f.edit || {}) },
        }));
        nextGalleries = { ...galleryOverrides, [productId]: cleanFrames };
        setGalleryOverrides(nextGalleries);
        await mediaDB.putGallery(productId, cleanFrames);
      }

      await persistCatalog(nextCatalog, nextGalleries, 'Product updated live!');
    },
    [catalogProducts, galleryOverrides, persistCatalog]
  );

  const deleteProduct = useCallback(
    async (productId) => {
      const target = catalogProducts.find((p) => p.id === productId);
      const nextCatalog = catalogProducts.filter((p) => p.id !== productId);
      const nextGalleries = { ...galleryOverrides };
      delete nextGalleries[productId];
      setGalleryOverrides(nextGalleries);
      await mediaDB.putGallery(productId, null);
      await persistCatalog(
        nextCatalog,
        nextGalleries,
        target ? `Removed "${target.name}".` : 'Product removed.'
      );
    },
    [catalogProducts, galleryOverrides, persistCatalog]
  );

  const setProductStockStatus = useCallback(
    async (productId, stockStatus) => {
      const target = catalogProducts.find((p) => p.id === productId);
      const nextCatalog = catalogProducts.map((p) =>
        p.id === productId ? { ...p, stockStatus } : p
      );
      const label =
        stockStatus === 'sold_out'
          ? 'Marked Sold Out'
          : stockStatus === 'low_stock'
          ? 'Marked Low Stock'
          : 'Marked In Stock';
      await persistCatalog(nextCatalog, galleryOverrides, target ? `${target.name}: ${label}` : label);
    },
    [catalogProducts, galleryOverrides, persistCatalog]
  );

  const toggleProductVisibility = useCallback(
    async (productId) => {
      const target = catalogProducts.find((p) => p.id === productId);
      const nextVisible = target ? target.visible === false : true;
      const nextCatalog = catalogProducts.map((p) =>
        p.id === productId ? { ...p, visible: nextVisible } : p
      );
      await persistCatalog(
        nextCatalog,
        galleryOverrides,
        target ? `${target.name} is now ${nextVisible ? 'visible on store' : 'hidden (draft)'}` : 'Visibility updated'
      );
    },
    [catalogProducts, galleryOverrides, persistCatalog]
  );

  const resetCatalogToDefault = useCallback(async () => {
    setCatalogProducts(DEFAULT_PRODUCTS);
    setHasCustomCatalog(false);
    await mediaDB.putCatalog(null);
    broadcastUpdate();
    addToast('Catalog restored to the default 18 VNTG™ pieces.', 'muted');
    pushToCloudIfEnabled(slotOverrides, galleryOverrides, DEFAULT_PRODUCTS);
  }, [broadcastUpdate, addToast, pushToCloudIfEnabled, slotOverrides, galleryOverrides]);

  const saveSlot = useCallback(
    async (slotKey, { src, edit }) => {
      const entry = {
        src,
        edit: { ...DEFAULT_EDIT, ...(edit || {}) },
        updatedAt: new Date().toISOString(),
      };
      const nextSlots = { ...slotOverrides, [slotKey]: entry };
      setSlotOverrides(nextSlots);
      await mediaDB.putSlot(slotKey, entry);
      broadcastUpdate();
      addToast('Photo saved live!');
      pushToCloudIfEnabled(nextSlots, galleryOverrides, hasCustomCatalog ? catalogProducts : null);
    },
    [slotOverrides, galleryOverrides, hasCustomCatalog, catalogProducts, broadcastUpdate, addToast, pushToCloudIfEnabled]
  );

  const resetSlot = useCallback(
    async (slotKey) => {
      const nextSlots = { ...slotOverrides };
      delete nextSlots[slotKey];
      setSlotOverrides(nextSlots);
      await mediaDB.putSlot(slotKey, null);
      broadcastUpdate();
      addToast('Photo restored to original.', 'muted');
      pushToCloudIfEnabled(nextSlots, galleryOverrides, hasCustomCatalog ? catalogProducts : null);
    },
    [slotOverrides, galleryOverrides, hasCustomCatalog, catalogProducts, broadcastUpdate, addToast, pushToCloudIfEnabled]
  );

  const saveProductGallery = useCallback(
    async (productId, galleryArray) => {
      const normalized = galleryArray.map((item, idx) => ({
        id: item.id || `${productId}_${Date.now()}_${idx}`,
        src: item.src,
        edit: { ...DEFAULT_EDIT, ...(item.edit || {}) },
      }));
      const nextGalleries = { ...galleryOverrides, [productId]: normalized };
      setGalleryOverrides(nextGalleries);
      await mediaDB.putGallery(productId, normalized);
      broadcastUpdate();
      addToast('Product gallery updated!');
      pushToCloudIfEnabled(slotOverrides, nextGalleries, hasCustomCatalog ? catalogProducts : null);
    },
    [galleryOverrides, slotOverrides, hasCustomCatalog, catalogProducts, broadcastUpdate, addToast, pushToCloudIfEnabled]
  );

  const resetProductGallery = useCallback(
    async (productId) => {
      const nextGalleries = { ...galleryOverrides };
      delete nextGalleries[productId];
      setGalleryOverrides(nextGalleries);
      await mediaDB.putGallery(productId, null);
      broadcastUpdate();
      addToast('Product gallery reset to defaults.', 'muted');
      pushToCloudIfEnabled(slotOverrides, nextGalleries, hasCustomCatalog ? catalogProducts : null);
    },
    [galleryOverrides, slotOverrides, hasCustomCatalog, catalogProducts, broadcastUpdate, addToast, pushToCloudIfEnabled]
  );

  const resetAllMedia = useCallback(async () => {
    setSlotOverrides({});
    setGalleryOverrides({});
    setCatalogProducts(DEFAULT_PRODUCTS);
    setHasCustomCatalog(false);
    await mediaDB.clearAll();
    broadcastUpdate();
    addToast('All products, stock statuses, and photos restored to defaults.', 'muted');
    pushToCloudIfEnabled({}, {}, DEFAULT_PRODUCTS);
  }, [broadcastUpdate, addToast, pushToCloudIfEnabled]);

  const exportBackupJson = useCallback(() => {
    const payload = {
      brand: BRAND_NAME,
      exportedAt: new Date().toISOString(),
      version: 2,
      catalog: catalogProducts,
      slots: slotOverrides,
      galleries: galleryOverrides,
    };
    const json = JSON.stringify(payload, null, 2);
    try {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `vntg-backdoor-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      addToast('Full store backup JSON downloaded!');
    } catch (e) {
      safeCopyText(json);
      addToast('Backup JSON copied to clipboard.');
    }
  }, [catalogProducts, slotOverrides, galleryOverrides, addToast]);

  const importBackupJson = useCallback(
    async (rawText) => {
      try {
        const parsed = JSON.parse(rawText);
        if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON structure');
        const incomingSlots = parsed.slots && typeof parsed.slots === 'object' ? parsed.slots : {};
        const incomingGalleries = parsed.galleries && typeof parsed.galleries === 'object' ? parsed.galleries : {};
        const incomingCatalog = Array.isArray(parsed.catalog) ? parsed.catalog.map(normalizeProduct) : null;

        await mediaDB.clearAll();
        for (const [k, v] of Object.entries(incomingSlots)) await mediaDB.putSlot(k, v);
        for (const [k, v] of Object.entries(incomingGalleries)) await mediaDB.putGallery(k, v);
        if (incomingCatalog) {
          await mediaDB.putCatalog(incomingCatalog);
          setCatalogProducts(incomingCatalog);
          setHasCustomCatalog(true);
        } else {
          setCatalogProducts(DEFAULT_PRODUCTS);
          setHasCustomCatalog(false);
        }
        setSlotOverrides(incomingSlots);
        setGalleryOverrides(incomingGalleries);
        broadcastUpdate();
        addToast('Full backup imported successfully!');
        pushToCloudIfEnabled(incomingSlots, incomingGalleries, incomingCatalog || DEFAULT_PRODUCTS);
        return true;
      } catch (e) {
        addToast('Could not import JSON file. Please check the file format.', 'error');
        return false;
      }
    },
    [broadcastUpdate, addToast, pushToCloudIfEnabled]
  );

  const updatePin = useCallback(
    (newPin) => {
      const clean = String(newPin || '').trim();
      if (clean.length < 4) {
        addToast('PIN must be at least 4 characters.', 'error');
        return false;
      }
      setOwnerPin(clean);
      safeStorage.set(STORAGE_KEYS.PIN, clean);
      addToast('Backdoor PIN updated!');
      return true;
    },
    [addToast]
  );

  const saveCloudConfig = useCallback(
    async (cfg) => {
      const clean = {
        projectId: String(cfg.projectId || '').trim(),
        apiKey: String(cfg.apiKey || '').trim(),
        enabled: Boolean(cfg.enabled && String(cfg.projectId || '').trim()),
      };
      setCloudConfig(clean);
      safeStorage.set(STORAGE_KEYS.CLOUD, clean);
      if (clean.enabled) {
        setStorageMode('cloud');
        try {
          setSyncStatus('syncing');
          const remote = await firestoreRest.pullBundle(clean);
          const hasRemote =
            remote &&
            (Object.keys(remote.slots || {}).length > 0 ||
              Object.keys(remote.galleries || {}).length > 0 ||
              (Array.isArray(remote.catalog) && remote.catalog.length > 0));
          if (hasRemote) {
            setSlotOverrides(remote.slots || {});
            setGalleryOverrides(remote.galleries || {});
            await mediaDB.clearAll();
            for (const [k, v] of Object.entries(remote.slots || {})) await mediaDB.putSlot(k, v);
            for (const [k, v] of Object.entries(remote.galleries || {})) await mediaDB.putGallery(k, v);
            if (Array.isArray(remote.catalog)) {
              const norm = remote.catalog.map(normalizeProduct);
              setCatalogProducts(norm);
              setHasCustomCatalog(true);
              await mediaDB.putCatalog(norm);
            }
          } else {
            await firestoreRest.pushBundle(clean, slotOverrides, galleryOverrides, catalogProducts);
          }
          setSyncStatus('synced');
          setLastSyncedAt(new Date().toISOString());
          addToast('Cloud sync connected!');
        } catch (e) {
          setSyncStatus('error');
          addToast('Saved settings, but Firebase REST connection failed. Using local IndexedDB.', 'muted');
        }
      } else {
        setStorageMode('indexeddb');
        setSyncStatus('idle');
        addToast('Switched to local IndexedDB storage.', 'muted');
      }
    },
    [slotOverrides, galleryOverrides, catalogProducts, addToast]
  );

  const manualCloudPull = useCallback(async () => {
    if (!cloudConfig || !cloudConfig.projectId) {
      addToast('Add your Firebase Project ID first.', 'muted');
      return;
    }
    try {
      setSyncStatus('syncing');
      const remote = await firestoreRest.pullBundle(cloudConfig);
      if (remote) {
        setSlotOverrides(remote.slots || {});
        setGalleryOverrides(remote.galleries || {});
        await mediaDB.clearAll();
        for (const [k, v] of Object.entries(remote.slots || {})) await mediaDB.putSlot(k, v);
        for (const [k, v] of Object.entries(remote.galleries || {})) await mediaDB.putGallery(k, v);
        if (Array.isArray(remote.catalog)) {
          const norm = remote.catalog.map(normalizeProduct);
          setCatalogProducts(norm);
          setHasCustomCatalog(true);
          await mediaDB.putCatalog(norm);
        }
        setSyncStatus('synced');
        setLastSyncedAt(new Date().toISOString());
        addToast('Pulled latest catalog & photos from Cloud!');
      }
    } catch (e) {
      setSyncStatus('error');
      addToast('Cloud pull failed. Check Firebase rules or network.', 'error');
    }
  }, [cloudConfig, addToast]);

  const manualCloudPush = useCallback(async () => {
    if (!cloudConfig || !cloudConfig.projectId) {
      addToast('Add your Firebase Project ID first.', 'muted');
      return;
    }
    try {
      setSyncStatus('syncing');
      await firestoreRest.pushBundle(cloudConfig, slotOverrides, galleryOverrides, catalogProducts);
      setSyncStatus('synced');
      setLastSyncedAt(new Date().toISOString());
      addToast('Published catalog & all photos to Cloud!');
    } catch (e) {
      setSyncStatus('error');
      addToast('Cloud publish failed. Check Firebase rules or network.', 'error');
    }
  }, [cloudConfig, slotOverrides, galleryOverrides, catalogProducts, addToast]);

  const requestStudioOpen = useCallback(
    (tab = 'products', productId = null) => {
      setStudioInitialTab(tab);
      setStudioFocusProductId(productId);
      if (unlocked) setStudioOpen(true);
      else setAccessModalOpen(true);
    },
    [unlocked]
  );

  const openEditorForSlot = useCallback(
    (slotKey) => {
      const slot = getSlot(slotKey);
      const def = getDefaultSlot(slotKey);
      setEditorTarget({
        kind: 'slot',
        slotKey,
        title: slot.label,
        currentSrc: slot.src,
        defaultSrc: def.src,
        currentEdit: slot.edit || { ...DEFAULT_EDIT },
        isCustom: slot.isCustom,
      });
    },
    [getSlot, getDefaultSlot]
  );

  const openEditorForGalleryItem = useCallback(
    (product, index) => {
      const gallery = getProductGallery(product);
      const item = gallery[index];
      if (!item) return;
      const defaultSrc =
        (product.images && product.images[index]) ||
        (product.images && product.images[0]) ||
        item.src;
      setEditorTarget({
        kind: 'gallery',
        productId: product.id,
        productName: product.name,
        index,
        title: `${product.name} — Photo ${index + 1}`,
        currentSrc: item.src,
        defaultSrc,
        currentEdit: item.edit || { ...DEFAULT_EDIT },
        isCustom: item.isCustom,
      });
    },
    [getProductGallery]
  );

  const openEditorForDraft = useCallback(({ title, src, edit, onSave }) => {
    setEditorTarget({
      kind: 'draft',
      title: title || 'Edit Draft Photo',
      currentSrc: src || '',
      defaultSrc: src || '',
      currentEdit: edit || { ...DEFAULT_EDIT },
      onDraftSave: onSave,
      isCustom: false,
    });
  }, []);

  const lockStudio = useCallback(() => {
    setUnlocked(false);
    setEditMode(false);
    setStudioOpen(false);
    setEditorTarget(null);
    try {
      if (
        typeof window !== 'undefined' &&
        ['#admin', '#backdoor', '#cms', '#owner'].includes(window.location.hash.toLowerCase())
      ) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch (e) {
      // Ignore
    }
    addToast('Backdoor locked. Storefront returned to public view.', 'muted');
  }, [addToast]);

  const unlockStudio = useCallback(() => {
    setUnlocked(true);
    setEditMode(false);
    setAccessModalOpen(false);
    setStudioOpen(true);
    addToast('Backdoor unlocked!');
  }, [addToast]);

  const customEditCount = useMemo(
    () =>
      Object.keys(slotOverrides).length +
      Object.keys(galleryOverrides).length +
      (hasCustomCatalog ? 1 : 0),
    [slotOverrides, galleryOverrides, hasCustomCatalog]
  );

  const value = useMemo(
    () => ({
      products: catalogProducts,
      visibleProducts,
      hasCustomCatalog,
      storageMode,
      syncStatus,
      lastSyncedAt,
      unlocked,
      editMode,
      setEditMode,
      accessModalOpen,
      setAccessModalOpen,
      studioOpen,
      setStudioOpen,
      studioInitialTab,
      setStudioInitialTab,
      studioFocusProductId,
      setStudioFocusProductId,
      editorTarget,
      setEditorTarget,
      ownerPin,
      cloudConfig,
      customEditCount,
      slotOverrides,
      galleryOverrides,
      getSlot,
      getDefaultSlot,
      getProductGallery,
      addProduct,
      updateProduct,
      deleteProduct,
      setProductStockStatus,
      toggleProductVisibility,
      resetCatalogToDefault,
      saveSlot,
      resetSlot,
      saveProductGallery,
      resetProductGallery,
      resetAllMedia,
      exportBackupJson,
      importBackupJson,
      updatePin,
      saveCloudConfig,
      manualCloudPull,
      manualCloudPush,
      requestStudioOpen,
      openEditorForSlot,
      openEditorForGalleryItem,
      openEditorForDraft,
      unlockStudio,
      lockStudio,
    }),
    [
      catalogProducts,
      visibleProducts,
      hasCustomCatalog,
      storageMode,
      syncStatus,
      lastSyncedAt,
      unlocked,
      editMode,
      accessModalOpen,
      studioOpen,
      studioInitialTab,
      studioFocusProductId,
      editorTarget,
      ownerPin,
      cloudConfig,
      customEditCount,
      slotOverrides,
      galleryOverrides,
      getSlot,
      getDefaultSlot,
      getProductGallery,
      addProduct,
      updateProduct,
      deleteProduct,
      setProductStockStatus,
      toggleProductVisibility,
      resetCatalogToDefault,
      saveSlot,
      resetSlot,
      saveProductGallery,
      resetProductGallery,
      resetAllMedia,
      exportBackupJson,
      importBackupJson,
      updatePin,
      saveCloudConfig,
      manualCloudPull,
      manualCloudPush,
      requestStudioOpen,
      openEditorForSlot,
      openEditorForGalleryItem,
      openEditorForDraft,
      unlockStudio,
      lockStudio,
    ]
  );

  return <MediaContext.Provider value={value}>{children}</MediaContext.Provider>;
};

/* ============================================================================
   8. REUSABLE BRAND COMPONENTS (Logo, TikTok Icon, EditableImage, Headings)
============================================================================ */
const TikTokIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const GoldSvgLogo = ({ className = 'h-10 w-auto' }) => {
  const gradIdRef = useRef(`vntg_gold_${Math.random().toString(36).slice(2, 9)}`);
  const gradId = gradIdRef.current;

  return (
    <svg
      viewBox="0 0 320 96"
      className={className}
      role="img"
      aria-label="VNTG — Vintage But Next Gen"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BF953F" />
          <stop offset="32%" stopColor="#FCF6BA" />
          <stop offset="58%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A6B18" />
        </linearGradient>
      </defs>
      <text
        x="160"
        y="56"
        textAnchor="middle"
        fill={`url(#${gradId})`}
        fontFamily="Georgia, serif"
        fontSize="58"
        fontWeight="700"
        letterSpacing="8"
      >
        VNTG
      </text>
      <line x1="16" y1="78" x2="68" y2="78" stroke={`url(#${gradId})`} strokeWidth="1.6" />
      <text
        x="160"
        y="83"
        textAnchor="middle"
        fill={`url(#${gradId})`}
        fontFamily="Arial, sans-serif"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="3.8"
      >
        VINTAGE BUT NEXT GEN
      </text>
      <line x1="252" y1="78" x2="304" y2="78" stroke={`url(#${gradId})`} strokeWidth="1.6" />
    </svg>
  );
};

const BrandLogo = ({ size = 'md', allowEditBadge = false, onClick = null, ariaLabel = 'VNTG Home' }) => {
  const { getSlot, editMode, openEditorForSlot } = useMedia();
  const logoSlot = getSlot('brand.logo');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [logoSlot.src]);

  const sizeClass =
    size === 'sm' ? 'h-9 w-28' : size === 'lg' ? 'h-16 w-48' : 'h-11 w-36';

  const logoVisual = imgError ? (
    <GoldSvgLogo className={size === 'sm' ? 'h-8 w-auto' : size === 'lg' ? 'h-14 w-auto' : 'h-10 w-auto'} />
  ) : (
    <img
      src={logoSlot.src}
      alt="VNTG™ — Vintage But Next Gen"
      onError={() => setImgError(true)}
      className="h-full w-full object-contain mix-blend-lighten select-none"
      style={{
        objectPosition: `${logoSlot.edit?.focalX ?? 50}% ${logoSlot.edit?.focalY ?? 50}%`,
        filter: buildCssFilter(logoSlot.edit),
        transform: buildImageTransform(logoSlot.edit),
      }}
    />
  );

  return (
    <div className="relative inline-flex items-center gap-2 shrink-0">
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${sizeClass} inline-flex items-center justify-center overflow-hidden bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md cursor-pointer`}
        >
          {logoVisual}
        </button>
      ) : (
        <div className={`${sizeClass} inline-flex items-center justify-center overflow-hidden`}>
          {logoVisual}
        </div>
      )}

      {allowEditBadge && editMode && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openEditorForSlot('brand.logo');
          }}
          className="px-2 py-1 rounded-md bg-[#D4AF37] text-[#0A0A0A] text-[10px] font-bold uppercase tracking-wider shadow hover:bg-[#FCF6BA] transition inline-flex items-center gap-1"
        >
          <Edit3 className="w-3 h-3" /> Logo
        </button>
      )}
    </div>
  );
};

const EditableImage = ({
  src,
  edit = DEFAULT_EDIT,
  alt = 'VNTG Menswear',
  slotKey = null,
  onEdit = null,
  containerClassName = '',
  className = '',
  objectFit = 'cover',
  showEditControl = true,
  fallbackTitle = 'VNTG™',
}) => {
  const { editMode, openEditorForSlot } = useMedia();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const handleEditClick = (e) => {
    e.stopPropagation();
    if (onEdit) onEdit();
    else if (slotKey) openEditorForSlot(slotKey);
  };

  return (
    <div className={`relative overflow-hidden bg-[#121212] ${containerClassName}`}>
      {!src || failed ? (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0A0A0A] via-[#17150F] to-[#0A0A0A] p-4 text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#D4AF37]">{BRAND_NAME}</span>
          <span className="vntg-serif text-sm text-[#EAE4D8] mt-1">{fallbackTitle}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`w-full h-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-500 ${className}`}
          style={{
            objectPosition: `${edit?.focalX ?? 50}% ${edit?.focalY ?? 25}%`,
            filter: buildCssFilter(edit),
            transform: buildImageTransform(edit),
          }}
        />
      )}

      {showEditControl && editMode && (onEdit || slotKey) && (
        <button
          type="button"
          onClick={handleEditClick}
          className="absolute top-2.5 right-2.5 z-20 px-2.5 py-1.5 rounded-lg bg-[#0A0A0A]/90 border border-[#D4AF37] text-[#FCF6BA] hover:bg-[#D4AF37] hover:text-[#0A0A0A] text-[10px] font-bold uppercase tracking-wider shadow-lg flex items-center gap-1 transition"
        >
          <Edit3 className="w-3 h-3" /> Edit Photo
        </button>
      )}
    </div>
  );
};

const SectionHeading = ({ eyebrow, title, subtitle, centered = false, light = false }) => (
  <div className={`space-y-2.5 mb-10 ${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
    {eyebrow && (
      <div className={`inline-flex items-center gap-2 ${centered ? 'justify-center' : ''}`}>
        <span className="w-6 h-px bg-[#D4AF37]" />
        <span className={`text-[11px] font-bold uppercase tracking-[0.26em] ${light ? 'text-[#F0CF6E]' : 'text-[#9A7B2C]'}`}>
          {eyebrow}
        </span>
        {centered && <span className="w-6 h-px bg-[#D4AF37]" />}
      </div>
    )}
    <h2 className={`vntg-serif text-3xl sm:text-4xl font-semibold leading-tight ${light ? 'text-[#FAF8F4]' : 'text-[#0F0F0F]'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`text-sm sm:text-base leading-relaxed ${light ? 'text-[#C8C2B6]' : 'text-[#5A554B]'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

const ProductCard = ({ product, navigate, onQuickAdded }) => {
  const { currency, wishlist, toggleWishlist, addToCart } = useStore();
  const { getProductGallery, openEditorForGalleryItem } = useMedia();
  const [hovered, setHovered] = useState(false);

  const gallery = getProductGallery(product);
  const cover = gallery[0] || { src: product.images[0], edit: DEFAULT_EDIT };
  const altFrame = gallery[1] || cover;
  const activeFrame = hovered ? altFrame : cover;
  const isSaved = wishlist.includes(product.id);
  const isSoldOut = product.stockStatus === 'sold_out';
  const isLowStock = product.stockStatus === 'low_stock';

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    if (isSoldOut) {
      navigate('product', { slug: product.slug });
      return;
    }
    addToCart(product, product.sizes[0], product.colors[0], 1);
    if (onQuickAdded) onQuickAdded();
  };

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate('product', { slug: product.slug })}
      className="group bg-white rounded-2xl border border-[#E7E1D5] hover:border-[#D4AF37] overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_18px_40px_rgba(10,10,10,0.09)] hover:-translate-y-1 flex flex-col"
    >
      <div className="relative aspect-[4/5] bg-[#121212] overflow-hidden">
        <EditableImage
          src={activeFrame.src}
          edit={activeFrame.edit}
          alt={product.name}
          containerClassName="w-full h-full"
          className={`group-hover:scale-105 ${isSoldOut ? 'opacity-70 grayscale-[40%]' : ''}`}
          fallbackTitle={product.collectionName}
          onEdit={() => openEditorForGalleryItem(product, 0)}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {isSoldOut ? (
            <span className="px-2.5 py-1 rounded-full bg-[#0A0A0A]/95 border border-red-400/70 text-red-200 text-[10px] font-bold uppercase tracking-wider">
              Sold Out
            </span>
          ) : (
            <>
              {product.badge && (
                <span className="px-2.5 py-1 rounded-full bg-[#0A0A0A]/90 border border-[#D4AF37]/60 text-[#F0CF6E] text-[10px] font-bold uppercase tracking-wider">
                  {product.badge}
                </span>
              )}
              {isLowStock && (
                <span className="px-2.5 py-1 rounded-full bg-[#2B1D05]/95 border border-[#D4AF37] text-[#FCF6BA] text-[10px] font-bold uppercase tracking-wider">
                  Low Stock
                </span>
              )}
            </>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          aria-label="Save item"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id, product.name);
          }}
          className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#E6DFD3] flex items-center justify-center text-[#0F0F0F] hover:border-[#D4AF37] hover:text-[#9A7B2C] transition shadow-md"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
        </button>

        {/* Quick Add / Sold Out Bar */}
        <div className="absolute inset-x-3 bottom-3 pr-12 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 z-10">
          {isSoldOut ? (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="w-full py-2.5 rounded-xl bg-[#0A0A0A]/90 border border-white/25 text-[#E8E2D6] text-xs font-bold uppercase tracking-wider shadow-lg flex items-center justify-center gap-1.5"
            >
              Sold Out · View
            </button>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="w-full py-2.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider shadow-lg flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Quick Add
            </button>
          )}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A7B2C]">
            {product.collectionName}
          </p>
          <h3 className="text-sm sm:text-[15px] font-semibold text-[#0F0F0F] mt-1 leading-snug line-clamp-2 group-hover:text-[#9A7B2C] transition">
            {product.name}
          </h3>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 pt-2.5 border-t border-[#F1ECE2]">
          <span className="text-sm font-bold text-[#0F0F0F]">
            {formatPrice(product.priceNgn, currency)}
          </span>
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c}
                title={c}
                className="w-3 h-3 rounded-full border border-black/15"
                style={{ backgroundColor: COLOR_HEX[c] || '#555' }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

/* ============================================================================
   9. CHROME: TOP BAR, HEADER, MOBILE MENU, SEARCH, CART DRAWER, FOOTER
============================================================================ */
const EditModeTopBar = () => {
  const { unlocked, editMode, setEditMode, setStudioOpen, storageMode, syncStatus, customEditCount, lockStudio } = useMedia();
  if (!unlocked) return null;

  return (
    <div className="sticky top-0 z-50 bg-[#1A1405] border-b border-[#D4AF37] px-3 sm:px-6 py-2 text-[#FAF8F4]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#D4AF37] text-[#0A0A0A] font-bold uppercase tracking-wider text-[10px]">
            <Lock className="w-3 h-3" /> Backdoor Active
          </span>
          <span className="hidden sm:inline text-[#E8CF82] font-medium">
            {storageMode === 'cloud'
              ? syncStatus === 'syncing'
                ? 'Syncing to Cloud...'
                : 'Cloud Connected'
              : 'Local High-Capacity Storage'}
          </span>
          {customEditCount > 0 && <span className="text-[11px] text-[#C8C2B6]">(customized)</span>}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setEditMode((v) => !v)}
            className={`px-3 py-1 rounded-lg text-[11px] font-semibold border transition flex items-center gap-1 ${
              editMode
                ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#FCF6BA]'
                : 'bg-transparent border-white/25 text-white/80 hover:border-[#D4AF37]'
            }`}
          >
            {editMode ? <Eye className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
            {editMode ? 'Photo Badges On' : 'Inline Photo Edit'}
          </button>
          <button
            type="button"
            onClick={() => setStudioOpen(true)}
            className="px-3 py-1 rounded-lg vntg-btn-gold text-[11px] font-bold flex items-center gap-1"
          >
            <Layers className="w-3.5 h-3.5" /> Open Admin
          </button>
          <button
            type="button"
            onClick={lockStudio}
            title="Lock Backdoor"
            className="px-2.5 py-1 rounded-lg border border-white/20 text-white/75 hover:text-white hover:border-[#D4AF37] text-[11px] flex items-center gap-1"
          >
            <Lock className="w-3.5 h-3.5" /> Lock &amp; Exit
          </button>
        </div>
      </div>
    </div>
  );
};

const AnnouncementTicker = () => {
  const tickerText = `${BRAND_NAME} — ${BRAND_MOTTO.toUpperCase()}  •  ${BRAND_TAGLINE.toUpperCase()}  •  ORDER DIRECTLY ON WHATSAPP`;
  return (
    <div className="bg-[#050505] border-b border-[#D4AF37]/25 overflow-hidden py-2">
      <div className="vntg-marquee flex whitespace-nowrap text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-[#E9CE7A]">
        <span className="mx-8">{tickerText}</span>
        <span className="mx-8">{tickerText}</span>
        <span className="mx-8">{tickerText}</span>
        <span className="mx-8">{tickerText}</span>
      </div>
    </div>
  );
};

const Header = ({ route, navigate, onOpenCart, onOpenSearch, onOpenMenu }) => {
  const { cartCount, currency, setCurrency } = useStore();
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'collections', label: 'Collections' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu + Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="lg:hidden p-2 rounded-lg text-[#FAF8F4] hover:text-[#F0CF6E] transition"
          >
            <Menu className="w-5 h-5" />
          </button>
          <BrandLogo
            size="md"
            allowEditBadge={true}
            onClick={() => navigate('home')}
            ariaLabel="VNTG Home"
          />
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`relative text-xs font-bold uppercase tracking-[0.2em] transition py-2 ${
                  active ? 'text-[#F0CF6E]' : 'text-[#DDD7CA] hover:text-[#F0CF6E]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 vntg-gold-gradient rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Currency, Search, Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          <select
            aria-label="Select currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="hidden sm:block bg-[#141414] border border-[#D4AF37]/35 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-[#F0CF6E] focus:outline-none focus:border-[#D4AF37] cursor-pointer"
          >
            {Object.values(CURRENCIES).map((c) => (
              <option key={c.code} value={c.code} className="bg-[#121212]">
                {c.code}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search store"
            className="p-2 rounded-lg text-[#FAF8F4] hover:text-[#F0CF6E] transition"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open bag"
            className="relative p-2 rounded-lg text-[#FAF8F4] hover:text-[#F0CF6E] transition inline-flex items-center gap-1.5"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="min-w-[18px] h-[18px] px-1 rounded-full vntg-gold-gradient text-[#0A0A0A] text-[10px] font-extrabold flex items-center justify-center absolute -top-0.5 -right-0.5">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

const MobileMenu = ({ open, onClose, navigate, route }) => {
  const { currency, setCurrency } = useStore();
  if (!open) return null;

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop All' },
    { id: 'collections', label: 'Collections' },
    { id: 'about', label: 'About VNTG™' },
    { id: 'contact', label: 'Contact' },
    { id: 'cart', label: 'Shopping Bag' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative z-10 w-80 max-w-[85vw] bg-[#0A0A0A] border-r border-[#D4AF37]/30 h-full flex flex-col justify-between p-5 vntg-slide-left">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <BrandLogo size="sm" onClick={() => { navigate('home'); onClose(); }} />
            <button type="button" onClick={onClose} className="p-2 text-[#C8C2B6] hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="mt-6 space-y-1.5">
            {links.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  navigate(item.id);
                  onClose();
                }}
                className={`w-full text-left px-3.5 py-3 rounded-xl text-sm font-bold uppercase tracking-[0.18em] transition ${
                  route === item.id
                    ? 'bg-[#D4AF37]/15 text-[#F0CF6E] border border-[#D4AF37]/40'
                    : 'text-[#E8E2D6] hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
            <p className="px-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Collections
            </p>
            <div className="grid grid-cols-2 gap-2 px-1">
              {COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => {
                    navigate('shop', { category: col.id });
                    onClose();
                  }}
                  className="px-2.5 py-2 rounded-lg bg-[#141414] border border-white/10 text-[11px] font-semibold text-[#DDD7CA] hover:border-[#D4AF37] text-left truncate"
                >
                  {col.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-white/10 space-y-4">
          <label className="block px-1">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A9386] block mb-1.5">
              Display Currency
            </span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full bg-[#151515] border border-[#D4AF37]/40 rounded-xl px-3 py-2.5 text-sm text-[#F0CF6E] font-semibold"
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code} className="bg-[#121212]">
                  {c.label}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-center gap-2.5 px-1">
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 rounded-xl bg-[#151515] border border-[#D4AF37]/35 text-[#F0CF6E] text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <TikTokIcon className="w-3.5 h-3.5" /> TikTok
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
};

const SearchModal = ({ open, onClose, navigate }) => {
  const { currency } = useStore();
  const { getProductGallery, visibleProducts } = useMedia();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return visibleProducts.slice(0, 6);
    return visibleProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collectionName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query, visibleProducts]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl bg-[#111111] border border-[#D4AF37]/45 rounded-2xl shadow-2xl overflow-hidden vntg-fade-up">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-5 h-5 text-[#D4AF37]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search baggy jeans, polos, watches, footwear, jackets..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#FAF8F4] placeholder-[#8A8377] focus:outline-none"
          />
          <button type="button" onClick={onClose} className="p-1 text-[#9A9386] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto vntg-scroll divide-y divide-white/5">
          {results.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#9A9386]">
              No pieces matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((p) => {
              const cover = getProductGallery(p)[0];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    navigate('product', { slug: p.slug });
                    onClose();
                  }}
                  className="w-full p-3.5 flex items-center gap-3.5 hover:bg-white/5 text-left transition"
                >
                  <div className="w-14 h-16 rounded-lg overflow-hidden bg-black shrink-0">
                    <EditableImage
                      src={cover ? cover.src : ''}
                      edit={cover ? cover.edit : DEFAULT_EDIT}
                      alt={p.name}
                      showEditControl={false}
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                      {p.collectionName}
                    </p>
                    <p className="text-sm font-semibold text-[#FAF8F4] truncate">{p.name}</p>
                    <p className="text-xs text-[#C8C2B6]">
                      {formatPrice(p.priceNgn, currency)}
                      {p.stockStatus === 'sold_out' && (
                        <span className="ml-2 text-red-400 font-bold uppercase text-[10px]">
                          Sold Out
                        </span>
                      )}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

const CartDrawer = ({ open, onClose, navigate }) => {
  const { cart, cartTotalNgn, currency, updateCartQty, removeFromCart } = useStore();
  const { getProductGallery, products } = useMedia();

  if (!open) return null;

  const totalFormatted = formatPrice(cartTotalNgn, currency);

  const handleQuickWhatsApp = () => {
    const msg = buildWhatsAppOrderMessage({
      items: cart,
      customer: null,
      totalFormatted,
      currencyCode: currency,
    });
    try {
      window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    } catch (e) {
      // Ignore popup error
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F4] h-full flex flex-col shadow-2xl vntg-slide-right">
        <div className="px-5 py-4 bg-[#0A0A0A] border-b border-[#D4AF37]/30 flex items-center justify-between text-[#FAF8F4]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D4AF37]">Your Bag</p>
            <h3 className="vntg-serif text-xl font-semibold">Shopping Cart</h3>
          </div>
          <button type="button" onClick={onClose} className="p-2 text-[#C8C2B6] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#EFECE5] flex items-center justify-center text-[#9A7B2C]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div>
                <p className="vntg-serif text-xl font-semibold text-[#0F0F0F]">Your bag is empty</p>
                <p className="text-sm text-[#6A6459] mt-1">Explore our six menswear collections.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigate('shop');
                  onClose();
                }}
                className="px-6 py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
              >
                Explore Shop
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              const cover = product ? getProductGallery(product)[0] : null;
              const isUnavailable = !product || product.stockStatus === 'sold_out';
              return (
                <div key={item.key} className="flex gap-3.5 bg-white p-3 rounded-2xl border border-[#E7E1D5]">
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-[#121212] shrink-0">
                    <EditableImage
                      src={cover ? cover.src : ''}
                      edit={cover ? cover.edit : DEFAULT_EDIT}
                      alt={item.name}
                      showEditControl={false}
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-[#0F0F0F] leading-snug line-clamp-1">
                          {item.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="text-[#8A8377] hover:text-red-600 p-0.5"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#6A6459] mt-0.5">
                        Size: <strong className="text-[#0F0F0F]">{item.size}</strong> · Color:{' '}
                        <strong className="text-[#0F0F0F]">{item.color}</strong>
                      </p>
                      {isUnavailable && (
                        <p className="text-[10px] font-bold text-red-600 uppercase mt-1">
                          Currently marked Sold Out — confirm on WhatsApp
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-lg border border-[#DCD5C7] bg-[#FAF8F4]">
                        <button type="button" onClick={() => updateCartQty(item.key, -1)} className="p-1.5 hover:text-[#9A7B2C]">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold">{item.qty}</span>
                        <button type="button" onClick={() => updateCartQty(item.key, 1)} className="p-1.5 hover:text-[#9A7B2C]">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#0F0F0F]">
                        {formatPrice(item.priceNgn * item.qty, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 bg-white border-t border-[#E7E1D5] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5A554B]">Subtotal</span>
              <span className="font-semibold text-[#0F0F0F]">{totalFormatted}</span>
            </div>
            <div className="flex items-center justify-between text-base font-bold border-t border-[#F0EAE0] pt-2.5">
              <span>Total</span>
              <span className="text-[#0F0F0F]">{totalFormatted}</span>
            </div>
            <p className="text-[11px] text-[#7A7367]">
              Delivery fee will be confirmed on WhatsApp based on your location.
            </p>
            <button
              type="button"
              onClick={() => {
                navigate('checkout');
                onClose();
              }}
              className="w-full py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
            >
              Proceed to Checkout
            </button>
            <button
              type="button"
              onClick={handleQuickWhatsApp}
              className="w-full py-3 rounded-xl border border-[#D4AF37] text-[#0F0F0F] hover:bg-[#D4AF37]/10 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition"
            >
              <MessageCircle className="w-4 h-4 text-[#9A7B2C]" /> Quick Checkout on WhatsApp
            </button>
            <button
              type="button"
              onClick={() => {
                navigate('cart');
                onClose();
              }}
              className="w-full text-center text-xs font-semibold text-[#6A6459] hover:text-[#9A7B2C] underline underline-offset-4 pt-1"
            >
              View Full Cart Page
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

const Footer = ({ navigate }) => {
  const { requestStudioOpen } = useMedia();
  const tapRef = useRef({ count: 0, timer: null });

  const handleSecretCopyrightTap = () => {
    tapRef.current.count += 1;
    if (tapRef.current.timer) window.clearTimeout(tapRef.current.timer);
    if (tapRef.current.count >= 5) {
      tapRef.current.count = 0;
      requestStudioOpen('products');
      return;
    }
    tapRef.current.timer = window.setTimeout(() => {
      tapRef.current.count = 0;
    }, 2600);
  };

  return (
    <footer className="bg-[#0A0A0A] text-[#FAF8F4] border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo size="lg" onClick={() => navigate('home')} />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              {BRAND_MOTTO}
            </p>
            <p className="text-sm text-[#AFA89A] leading-relaxed">
              {BRAND_TAGLINE} Quality, elegance, and affordability redefining men&apos;s fashion.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VNTG TikTok"
                className="w-10 h-10 rounded-full bg-[#161616] border border-[#D4AF37]/40 text-[#F0CF6E] hover:bg-[#D4AF37] hover:text-[#0A0A0A] flex items-center justify-center transition"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VNTG WhatsApp"
                className="w-10 h-10 rounded-full bg-[#161616] border border-[#D4AF37]/40 text-[#F0CF6E] hover:bg-[#D4AF37] hover:text-[#0A0A0A] flex items-center justify-center transition"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8C2B6]">
              {COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <button
                    type="button"
                    onClick={() => navigate('shop', { category: col.id })}
                    className="hover:text-[#F0CF6E] transition"
                  >
                    {col.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8C2B6]">
              <li><button type="button" onClick={() => navigate('home')} className="hover:text-[#F0CF6E] transition">Home</button></li>
              <li><button type="button" onClick={() => navigate('shop')} className="hover:text-[#F0CF6E] transition">Shop All</button></li>
              <li><button type="button" onClick={() => navigate('collections')} className="hover:text-[#F0CF6E] transition">Collections</button></li>
              <li><button type="button" onClick={() => navigate('about')} className="hover:text-[#F0CF6E] transition">About {BRAND_NAME}</button></li>
              <li><button type="button" onClick={() => navigate('contact')} className="hover:text-[#F0CF6E] transition">Contact</button></li>
              <li><button type="button" onClick={() => navigate('cart')} className="hover:text-[#F0CF6E] transition">Shopping Bag</button></li>
            </ul>
          </div>

          {/* Order Direct */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-4">
              Direct Orders
            </h4>
            <p className="text-sm text-[#AFA89A] leading-relaxed">
              Every order is confirmed personally on WhatsApp for fast availability check and location-based delivery fee.
            </p>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#F0CF6E] hover:underline"
            >
              <Phone className="w-4 h-4" /> {WHATSAPP_DISPLAY}
            </a>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#141414] border border-[#D4AF37]/40 text-[#F0CF6E] hover:bg-[#D4AF37]/15 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4" /> Order on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8A8377]">
          <p onClick={handleSecretCopyrightTap} className="select-none cursor-default">
            © {new Date().getFullYear()} {BRAND_NAME} — {BRAND_SUBTITLE}. All rights reserved.
          </p>
          <p className="text-[#C7A955] font-medium tracking-wider">{BRAND_MOTTO}</p>
        </div>
      </div>
    </footer>
  );
};

/* ============================================================================
   10. PRIVATE BACKDOOR ADMIN CMS & PICTURE EDITOR
   Zero public links or edit buttons on the storefront. Secret entry via:
     1) URL hash: #admin (or #backdoor, #cms, #owner, ?admin=1)
     2) Keyboard shortcut: Ctrl + Shift + A (Cmd + Shift + A on Mac)
     3) Tap / click the footer copyright line 5 times quickly
============================================================================ */
const OwnerAccessModal = () => {
  const { accessModalOpen, setAccessModalOpen, ownerPin, unlockStudio } = useMedia();
  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState('');
  const [showPinHint, setShowPinHint] = useState(false);

  useEffect(() => {
    if (!accessModalOpen) {
      setPinInput('');
      setError('');
      setShowPinHint(false);
    }
  }, [accessModalOpen]);

  if (!accessModalOpen) return null;

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pinInput.trim() === ownerPin) {
      unlockStudio();
    } else {
      setError('Incorrect PIN. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setAccessModalOpen(false)} />
      <div className="relative z-10 w-full max-w-md bg-[#121212] border border-[#D4AF37]/50 rounded-2xl p-6 sm:p-7 shadow-2xl vntg-fade-up">
        <button
          type="button"
          onClick={() => setAccessModalOpen(false)}
          className="absolute top-4 right-4 text-[#9A9386] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl vntg-gold-gradient flex items-center justify-center mb-4">
          <Lock className="w-6 h-6 text-[#0A0A0A]" />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#D4AF37]">Restricted Portal</p>
        <h3 className="vntg-serif text-2xl font-semibold text-[#FAF8F4] mt-1">{BRAND_NAME} Backdoor Admin</h3>
        <p className="text-sm text-[#B8B2A6] mt-1.5 leading-relaxed">
          Private management access for adding products, managing photos, marking items sold out, and updating store banners.
        </p>

        <form onSubmit={handleUnlock} className="mt-5 space-y-3">
          <div>
            <label className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37] block mb-1.5">
              Access PIN
            </label>
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setError('');
              }}
              placeholder="Enter backdoor PIN"
              className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-white/15 focus:border-[#D4AF37] text-[#FAF8F4] text-sm focus:outline-none"
            />
            {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <Unlock className="w-4 h-4" /> Enter Backdoor
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-white/10 text-center">
          <button
            type="button"
            onClick={() => setShowPinHint((v) => !v)}
            className="text-[11px] text-[#8E877B] hover:text-[#D4AF37] underline underline-offset-4"
          >
            {showPinHint ? 'Hide setup hint' : 'First-time setup hint'}
          </button>
          {showPinHint && (
            <p className="text-xs text-[#C8C2B6] mt-2 bg-[#0A0A0A] border border-white/10 rounded-xl p-3">
              Default initial PIN is <strong className="text-[#F0CF6E] font-mono">{DEFAULT_PIN}</strong>. Change it anytime inside the <strong>Access &amp; PIN</strong> tab.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const PhotoEditorModal = () => {
  const {
    editorTarget,
    setEditorTarget,
    saveSlot,
    resetSlot,
    products,
    getProductGallery,
    saveProductGallery,
  } = useMedia();
  const { addToast } = useStore();

  const [src, setSrc] = useState('');
  const [edit, setEdit] = useState({ ...DEFAULT_EDIT });
  const [urlInput, setUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [isDraggingFocal, setIsDraggingFocal] = useState(false);
  const fileRef = useRef(null);
  const previewRef = useRef(null);

  useEffect(() => {
    if (editorTarget) {
      setSrc(editorTarget.currentSrc || '');
      setEdit({ ...DEFAULT_EDIT, ...(editorTarget.currentEdit || {}) });
      setUrlInput('');
    }
  }, [editorTarget]);

  if (!editorTarget) return null;

  const updateFocalFromPointer = (clientX, clientY) => {
    if (!previewRef.current) return;
    const rect = previewRef.current.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setEdit((prev) => ({ ...prev, focalX: Math.round(x), focalY: Math.round(y) }));
  };

  const handleFileUpload = async (file) => {
    if (!file || !file.type.startsWith('image/')) {
      addToast('Please choose a valid image file.', 'error');
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file, 1400, 0.85);
      setSrc(dataUrl);
      addToast('Photo loaded. Click Save Photo to publish.');
    } catch (e) {
      addToast('Could not load that image file.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleApplyUrl = () => {
    const clean = urlInput.trim();
    if (!/^https?:\/\//i.test(clean)) {
      addToast('Enter a valid https:// image URL.', 'error');
      return;
    }
    setSrc(clean);
    setUrlInput('');
  };

  const applyPreset = (preset) => {
    setEdit((prev) => ({ ...prev, ...preset.values, preset: preset.id }));
  };

  const handleSave = async () => {
    if (!src) {
      addToast('Please upload or paste an image first.', 'error');
      return;
    }
    if (editorTarget.kind === 'slot') {
      await saveSlot(editorTarget.slotKey, { src, edit });
    } else if (editorTarget.kind === 'gallery') {
      const product = products.find((p) => p.id === editorTarget.productId);
      if (product) {
        const currentGallery = getProductGallery(product);
        const nextGallery = currentGallery.map((item, idx) =>
          idx === editorTarget.index ? { ...item, src, edit } : item
        );
        await saveProductGallery(product.id, nextGallery);
      }
    } else if (editorTarget.kind === 'draft' && typeof editorTarget.onDraftSave === 'function') {
      editorTarget.onDraftSave(src, edit);
      addToast('Draft photo updated!');
    }
    setEditorTarget(null);
  };

  const handleReset = async () => {
    if (editorTarget.kind === 'slot') {
      await resetSlot(editorTarget.slotKey);
    } else if (editorTarget.kind === 'gallery') {
      setSrc(editorTarget.defaultSrc || src);
      setEdit({ ...DEFAULT_EDIT });
      addToast('Restored default preview — click Save Photo to apply.', 'muted');
      return;
    }
    setEditorTarget(null);
  };

  const handleDownloadPng = () => {
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth || 1000;
          canvas.height = img.naturalHeight || 1000;
          const ctx = canvas.getContext('2d');
          ctx.filter = buildCssFilter(edit);
          ctx.translate(canvas.width / 2, canvas.height / 2);
          ctx.rotate((edit.rotate * Math.PI) / 180);
          ctx.scale(edit.flipX ? -edit.zoom : edit.zoom, edit.zoom);
          ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);
          const url = canvas.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = url;
          a.download = `vntg-photo-${Date.now()}.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          addToast('PNG downloaded!');
        } catch (e) {
          addToast('External image CORS blocks PNG export. Upload a local photo to export PNG.', 'muted');
        }
      };
      img.onerror = () => {
        addToast('Could not export this external image. Try uploading it locally first.', 'muted');
      };
      img.src = src;
    } catch (e) {
      addToast('Download failed.', 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setEditorTarget(null)} />
      <div className="relative z-10 w-full max-w-5xl max-h-[92vh] bg-[#111111] border border-[#D4AF37]/50 rounded-2xl overflow-hidden flex flex-col shadow-2xl vntg-fade-up">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#0A0A0A] border-b border-white/10 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">Photo Studio Editor</p>
            <h3 className="text-sm sm:text-base font-semibold text-[#FAF8F4] truncate">{editorTarget.title}</h3>
          </div>
          <button type="button" onClick={() => setEditorTarget(null)} className="p-1.5 text-[#9A9386] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto vntg-scroll grid lg:grid-cols-12 gap-5 p-4 sm:p-6">
          {/* Left: Interactive Canvas Preview */}
          <div className="lg:col-span-7 space-y-3">
            <div
              ref={previewRef}
              onPointerDown={(e) => {
                setIsDraggingFocal(true);
                updateFocalFromPointer(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (isDraggingFocal) updateFocalFromPointer(e.clientX, e.clientY);
              }}
              onPointerUp={() => setIsDraggingFocal(false)}
              onPointerLeave={() => setIsDraggingFocal(false)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const f = e.dataTransfer?.files?.[0];
                if (f) handleFileUpload(f);
              }}
              className="relative aspect-[4/5] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#050505] border border-[#D4AF37]/35 cursor-crosshair select-none touch-none"
            >
              {src ? (
                <img
                  src={src}
                  alt="Preview"
                  draggable={false}
                  className="w-full h-full object-cover pointer-events-none"
                  style={{
                    objectPosition: `${edit.focalX}% ${edit.focalY}%`,
                    filter: buildCssFilter(edit),
                    transform: buildImageTransform(edit),
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-[#9A9386]">
                  Drop an image here or upload below
                </div>
              )}

              {/* Focal Point Reticle */}
              <div
                className="w-6 h-6 -ml-3 -mt-3 rounded-full border-2 border-[#FCF6BA] bg-[#D4AF37]/30 shadow-lg absolute pointer-events-none"
                style={{ left: `${edit.focalX}%`, top: `${edit.focalY}%` }}
              />
              <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-[10px] font-semibold text-[#F0CF6E] pointer-events-none">
                Tap or drag to frame ({edit.focalX}%, {edit.focalY}%)
              </span>
            </div>

            {/* Quick Replace Controls */}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFileUpload(f);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => fileRef.current && fileRef.current.click()}
                className="px-4 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Upload className="w-3.5 h-3.5" /> {uploading ? 'Processing...' : 'Replace File'}
              </button>
              <div className="flex flex-1 gap-2">
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="Or paste https:// image URL..."
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs text-[#FAF8F4] focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyUrl}
                  className="px-3.5 py-2 rounded-xl border border-[#D4AF37]/60 text-[#F0CF6E] text-xs font-bold hover:bg-[#D4AF37]/15"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* Right: Framing, Transform, Presets & Sliders */}
          <div className="lg:col-span-5 space-y-5">
            {/* Transform Controls */}
            <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">Transform &amp; Framing</h4>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEdit((prev) => ({ ...prev, rotate: (prev.rotate + 90) % 360 }))}
                  className="flex-1 py-2 rounded-lg bg-[#0A0A0A] border border-white/15 text-xs text-[#FAF8F4] hover:border-[#D4AF37] flex items-center justify-center gap-1.5"
                >
                  <RotateCw className="w-3.5 h-3.5" /> Rotate 90°
                </button>
                <button
                  type="button"
                  onClick={() => setEdit((prev) => ({ ...prev, flipX: !prev.flipX }))}
                  className={`flex-1 py-2 rounded-lg border text-xs flex items-center justify-center gap-1.5 ${
                    edit.flipX ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#FCF6BA]' : 'bg-[#0A0A0A] border-white/15 text-[#FAF8F4]'
                  }`}
                >
                  <FlipHorizontal className="w-3.5 h-3.5" /> Flip
                </button>
              </div>
              <label className="block space-y-1">
                <div className="flex justify-between text-[11px] text-[#C8C2B6]">
                  <span>Zoom</span>
                  <span className="font-mono text-[#F0CF6E]">{edit.zoom.toFixed(2)}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={2.2}
                  step={0.05}
                  value={edit.zoom}
                  onChange={(e) => setEdit((prev) => ({ ...prev, zoom: Number(e.target.value) }))}
                  className="w-full accent-[#D4AF37]"
                />
              </label>
            </div>

            {/* Editorial Presets */}
            <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">Editorial Presets</h4>
              <div className="grid grid-cols-2 gap-2">
                {FILTER_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className={`py-2 px-2.5 rounded-lg text-[11px] font-semibold border transition ${
                      edit.preset === p.id
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#FCF6BA]'
                        : 'bg-[#0A0A0A] border-white/10 text-[#C8C2B6] hover:border-white/30'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Fine Sliders */}
            <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">Color Adjustments</h4>
              {[
                { key: 'brightness', label: 'Brightness', min: 50, max: 150, unit: '%' },
                { key: 'contrast', label: 'Contrast', min: 50, max: 160, unit: '%' },
                { key: 'saturate', label: 'Saturation', min: 0, max: 180, unit: '%' },
                { key: 'sepia', label: 'Warmth / Sepia', min: 0, max: 80, unit: '%' },
                { key: 'grayscale', label: 'Grayscale', min: 0, max: 100, unit: '%' },
              ].map((s) => (
                <label key={s.key} className="block space-y-1">
                  <div className="flex justify-between text-[11px] text-[#C8C2B6]">
                    <span>{s.label}</span>
                    <span className="font-mono text-[#F0CF6E]">
                      {edit[s.key]}
                      {s.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={1}
                    value={edit[s.key]}
                    onChange={(e) =>
                      setEdit((prev) => ({ ...prev, preset: 'custom', [s.key]: Number(e.target.value) }))
                    }
                    className="w-full accent-[#D4AF37]"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-[#0A0A0A] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {editorTarget.kind !== 'draft' && (
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-2 rounded-xl border border-white/15 text-[#C8C2B6] hover:text-white hover:border-[#D4AF37] text-xs font-semibold flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Original
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadPng}
              className="px-3.5 py-2 rounded-xl border border-[#D4AF37]/40 text-[#F0CF6E] hover:bg-[#D4AF37]/10 text-xs font-semibold flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Download PNG
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditorTarget(null)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#ABA599] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-6 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" /> Save Photo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductEditorPanel = ({ editingProduct, onCancel, onDone }) => {
  const { addProduct, updateProduct, getProductGallery, openEditorForDraft } = useMedia();
  const { addToast } = useStore();
  const isNew = !editingProduct;

  const [name, setName] = useState(editingProduct?.name || '');
  const [collection, setCollection] = useState(editingProduct?.collection || COLLECTIONS[0].id);
  const [priceNgn, setPriceNgn] = useState(String(editingProduct?.priceNgn || 45000));
  const [badge, setBadge] = useState(editingProduct?.badge || '');
  const [stockStatus, setStockStatus] = useState(editingProduct?.stockStatus || 'in_stock');
  const [visible, setVisible] = useState(editingProduct ? editingProduct.visible !== false : true);
  const [featured, setFeatured] = useState(Boolean(editingProduct?.featured));
  const [sizesText, setSizesText] = useState(
    editingProduct ? editingProduct.sizes.join(', ') : COLLECTIONS[0].sizes.join(', ')
  );
  const [colors, setColors] = useState(editingProduct ? editingProduct.colors : ['Black']);
  const [customColor, setCustomColor] = useState('');
  const [fabric, setFabric] = useState(editingProduct?.fabric || '');
  const [fit, setFit] = useState(editingProduct?.fit || '');
  const [description, setDescription] = useState(editingProduct?.description || '');

  const [frames, setFrames] = useState(() => {
    if (editingProduct) {
      return getProductGallery(editingProduct).map((f) => ({
        id: f.id,
        src: f.src,
        edit: { ...DEFAULT_EDIT, ...(f.edit || {}) },
      }));
    }
    return [];
  });
  const [urlInput, setUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const handleCollectionChange = (nextColId) => {
    setCollection(nextColId);
    if (isNew) {
      const col = COLLECTION_MAP[nextColId];
      if (col) setSizesText(col.sizes.join(', '));
    }
  };

  const handleAddFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) return;
    setUploading(true);
    try {
      const loaded = [];
      for (const f of files) {
        const dataUrl = await compressImageFile(f, 1280, 0.84);
        loaded.push({
          id: `frame_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          src: dataUrl,
          edit: { ...DEFAULT_EDIT },
        });
      }
      setFrames((prev) => [...prev, ...loaded]);
      addToast(`${loaded.length} photo(s) added!`);
    } catch (e) {
      addToast('Could not read one or more image files.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleAddUrl = () => {
    const clean = urlInput.trim();
    if (!/^https?:\/\//i.test(clean)) {
      addToast('Enter a valid https:// image URL.', 'error');
      return;
    }
    setFrames((prev) => [...prev, { id: `url_${Date.now()}`, src: clean, edit: { ...DEFAULT_EDIT } }]);
    setUrlInput('');
  };

  const moveFrame = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= frames.length) return;
    setFrames((prev) => {
      const next = [...prev];
      const tmp = next[idx];
      next[idx] = next[target];
      next[target] = tmp;
      return next;
    });
  };

  const makeCover = (idx) => {
    if (idx === 0) return;
    setFrames((prev) => {
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.unshift(item);
      return next;
    });
  };

  const removeFrame = (idx) => {
    setFrames((prev) => prev.filter((_, i) => i !== idx));
  };

  const toggleColor = (c) => {
    setColors((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  };

  const handleAddCustomColor = () => {
    const clean = customColor.trim();
    if (!clean) return;
    if (!colors.includes(clean)) setColors((prev) => [...prev, clean]);
    setCustomColor('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      addToast('Please enter a product name.', 'error');
      return;
    }
    const col = COLLECTION_MAP[collection] || COLLECTIONS[0];
    const parsedSizes = sizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const safeFrames =
      frames.length > 0
        ? frames
        : [{ id: `def_${Date.now()}`, src: col.image, edit: { ...DEFAULT_EDIT } }];

    const payload = {
      name: name.trim(),
      collection,
      priceNgn: Math.max(0, Number(priceNgn) || 0),
      badge: badge.trim(),
      stockStatus,
      visible,
      featured,
      sizes: parsedSizes.length > 0 ? parsedSizes : col.sizes,
      colors: colors.length > 0 ? colors : ['Black'],
      fabric: fabric.trim() || 'Premium curated fabric',
      fit: fit.trim() || 'Signature VNTG™ Fit',
      description: description.trim() || 'Crafted for identity, confidence, and timeless style.',
      images: safeFrames.map((f) => f.src),
    };

    if (isNew) {
      await addProduct(payload, safeFrames);
    } else {
      await updateProduct(editingProduct.id, payload, safeFrames);
    }
    onDone();
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
            {isNew ? 'Create Piece' : 'Editing Piece'}
          </p>
          <h3 className="vntg-serif text-xl sm:text-2xl font-semibold text-[#FAF8F4]">
            {isNew ? 'Add New Product' : editingProduct.name}
          </h3>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="px-3.5 py-2 rounded-xl border border-white/15 text-xs text-[#CFC9BC] hover:text-white inline-flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
      </div>

      {/* Product Pictures Manager */}
      <div className="bg-[#161616] border border-[#D4AF37]/30 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F0CF6E]">
              Product Pictures ({frames.length})
            </h4>
            <p className="text-[11px] text-[#9A9386]">
              Add multiple photos, reorder them, crop/filter, or remove anytime.
            </p>
          </div>
          <div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleAddFiles(e.target.files);
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => fileRef.current && fileRef.current.click()}
              className="px-3.5 py-2 rounded-xl vntg-btn-gold text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" /> {uploading ? 'Uploading...' : 'Upload Photo(s)'}
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Or paste an image https:// URL..."
            className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs text-[#FAF8F4] focus:border-[#D4AF37] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddUrl}
            className="px-4 py-2 rounded-xl border border-[#D4AF37]/60 text-[#F0CF6E] text-xs font-bold hover:bg-[#D4AF37]/15"
          >
            Add URL
          </button>
        </div>

        {frames.length === 0 ? (
          <div className="py-6 px-4 rounded-xl border border-dashed border-white/20 text-center text-xs text-[#9A9386]">
            No photos added yet — upload from your phone/computer or paste a URL above (otherwise the collection cover image will be used).
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {frames.map((frame, idx) => (
              <div key={frame.id} className="bg-[#0E0E0E] border border-white/10 rounded-xl overflow-hidden flex flex-col">
                <div className="aspect-[4/5] relative bg-black">
                  <EditableImage
                    src={frame.src}
                    edit={frame.edit}
                    alt={`Draft ${idx + 1}`}
                    showEditControl={false}
                    containerClassName="w-full h-full"
                  />
                  {idx === 0 && (
                    <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-[#D4AF37] text-[#0A0A0A] text-[9px] font-bold uppercase">
                      Cover
                    </span>
                  )}
                </div>
                <div className="p-2 space-y-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      openEditorForDraft({
                        title: `${name || 'New Piece'} — Photo ${idx + 1}`,
                        src: frame.src,
                        edit: frame.edit,
                        onSave: (nextSrc, nextEdit) => {
                          setFrames((prev) =>
                            prev.map((f, i) => (i === idx ? { ...f, src: nextSrc, edit: nextEdit } : f))
                          );
                        },
                      })
                    }
                    className="w-full py-1 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F0CF6E] text-[10px] font-bold hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition"
                  >
                    Crop / Filter
                  </button>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveFrame(idx, -1)}
                      className="p-1 text-white/75 disabled:opacity-30 hover:text-[#D4AF37]"
                      title="Move Left"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    {idx !== 0 && (
                      <button
                        type="button"
                        onClick={() => makeCover(idx)}
                        className="text-[9px] font-bold text-[#D4AF37] hover:underline"
                      >
                        Cover
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={idx === frames.length - 1}
                      onClick={() => moveFrame(idx, 1)}
                      className="p-1 text-white/75 disabled:opacity-30 hover:text-[#D4AF37]"
                      title="Move Right"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFrame(idx)}
                      className="p-1 text-red-400 hover:bg-red-500/20 rounded"
                      title="Remove Photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Basic Details */}
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-1.5">
            Product Name *
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Obsidian Vintage Cargo Jeans"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 focus:border-[#D4AF37] text-sm text-[#FAF8F4] focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-1.5">
            Collection *
          </span>
          <select
            value={collection}
            onChange={(e) => handleCollectionChange(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 focus:border-[#D4AF37] text-sm text-[#FAF8F4] focus:outline-none"
          >
            {COLLECTIONS.map((col) => (
              <option key={col.id} value={col.id} className="bg-[#121212]">
                {col.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-1.5">
            Price (NGN ₦) *
          </span>
          <input
            type="number"
            min={0}
            required
            value={priceNgn}
            onChange={(e) => setPriceNgn(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 focus:border-[#D4AF37] text-sm text-[#FAF8F4] focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-1.5">
            Badge (optional)
          </span>
          <input
            type="text"
            value={badge}
            onChange={(e) => setBadge(e.target.value)}
            placeholder="e.g. New Drop, Limited, Best Seller"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 focus:border-[#D4AF37] text-sm text-[#FAF8F4] focus:outline-none"
          />
        </label>
      </div>

      {/* Availability Status */}
      <div className="bg-[#161616] border border-white/10 rounded-2xl p-4 space-y-3">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block">
          Availability &amp; Visibility
        </span>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'in_stock', label: 'In Stock' },
            { id: 'low_stock', label: 'Low Stock' },
            { id: 'sold_out', label: 'Sold Out' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStockStatus(s.id)}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition ${
                stockStatus === s.id
                  ? s.id === 'sold_out'
                    ? 'bg-red-950/60 border-red-400 text-red-200'
                    : s.id === 'low_stock'
                    ? 'bg-[#2E2005] border-[#D4AF37] text-[#FCF6BA]'
                    : 'bg-emerald-950/60 border-emerald-400 text-emerald-200'
                  : 'bg-[#0A0A0A] border-white/10 text-[#ABA599] hover:border-white/30'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-5 pt-1 text-xs text-[#DDD7CA]">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} className="accent-[#D4AF37]" />
            Visible on public storefront (uncheck to hide as draft)
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="accent-[#D4AF37]" />
            Feature on Home page
          </label>
        </div>
      </div>

      {/* Sizes & Colors */}
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-1.5">
            Sizes (comma separated)
          </span>
          <input
            type="text"
            value={sizesText}
            onChange={(e) => setSizesText(e.target.value)}
            placeholder="S, M, L, XL, XXL"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 focus:border-[#D4AF37] text-sm text-[#FAF8F4] focus:outline-none"
          />
        </label>
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-1.5">
            Add Custom Color
          </span>
          <div className="flex gap-2">
            <input
              type="text"
              value={customColor}
              onChange={(e) => setCustomColor(e.target.value)}
              placeholder="e.g. Burgundy"
              className="flex-1 px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-sm text-[#FAF8F4] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddCustomColor}
              className="px-3.5 rounded-xl border border-[#D4AF37]/50 text-[#F0CF6E] text-xs font-bold"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {Array.from(new Set([...Object.keys(COLOR_HEX), ...colors])).map((c) => {
          const active = colors.includes(c);
          return (
            <button
              key={c}
              type="button"
              onClick={() => toggleColor(c)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition ${
                active ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#FCF6BA]' : 'bg-[#0A0A0A] border-white/15 text-[#9A9386]'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full border border-white/30" style={{ backgroundColor: COLOR_HEX[c] || '#555' }} />
              {c}
            </button>
          );
        })}
      </div>

      {/* Fabric, Fit, Description */}
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-1.5">
            Fabric / Material
          </span>
          <input
            type="text"
            value={fabric}
            onChange={(e) => setFabric(e.target.value)}
            placeholder="e.g. 300gsm Combed Cotton"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 focus:border-[#D4AF37] text-sm text-[#FAF8F4] focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-1.5">
            Fit Note
          </span>
          <input
            type="text"
            value={fit}
            onChange={(e) => setFit(e.target.value)}
            placeholder="e.g. Boxy Relaxed Fit"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 focus:border-[#D4AF37] text-sm text-[#FAF8F4] focus:outline-none"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] block mb-1.5">
          Description
        </span>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short luxury description of the piece..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-sm text-[#FAF8F4] focus:border-[#D4AF37] focus:outline-none resize-none"
        />
      </label>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
        <button type="button" onClick={onCancel} className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#ABA599] hover:text-white">
          Cancel
        </button>
        <button
          type="submit"
          className="px-7 py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider flex items-center gap-2"
        >
          <Save className="w-4 h-4" /> {isNew ? 'Publish Product' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
};

const MediaStudioDrawer = () => {
  const {
    products,
    studioOpen,
    setStudioOpen,
    studioInitialTab,
    studioFocusProductId,
    setStudioFocusProductId,
    getSlot,
    openEditorForSlot,
    resetSlot,
    getProductGallery,
    deleteProduct,
    setProductStockStatus,
    toggleProductVisibility,
    resetCatalogToDefault,
    exportBackupJson,
    importBackupJson,
    resetAllMedia,
    cloudConfig,
    saveCloudConfig,
    manualCloudPull,
    manualCloudPush,
    syncStatus,
    storageMode,
    updatePin,
  } = useMedia();
  const { addToast } = useStore();

  const [tab, setTab] = useState(studioInitialTab || 'products');
  const [editorMode, setEditorMode] = useState(null);
  const [adminSearch, setAdminSearch] = useState('');
  const [adminColFilter, setAdminColFilter] = useState('all');
  const [adminStockFilter, setAdminStockFilter] = useState('all');
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [confirmResetCatalog, setConfirmResetCatalog] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  const [pinDraft, setPinDraft] = useState('');
  const [cloudProjectId, setCloudProjectId] = useState(cloudConfig.projectId || '');
  const [cloudApiKey, setCloudApiKey] = useState(cloudConfig.apiKey || '');
  const [cloudEnabled, setCloudEnabled] = useState(Boolean(cloudConfig.enabled));
  const [copiedLink, setCopiedLink] = useState(false);

  const importInputRef = useRef(null);

  useEffect(() => {
    if (studioOpen) {
      setTab(studioInitialTab || 'products');
      if (studioFocusProductId) {
        const found = products.find((p) => p.id === studioFocusProductId);
        if (found) {
          setTab('products');
          setEditorMode({ type: 'edit', product: found });
        }
        setStudioFocusProductId(null);
      } else {
        setEditorMode(null);
      }
      setCloudProjectId(cloudConfig.projectId || '');
      setCloudApiKey(cloudConfig.apiKey || '');
      setCloudEnabled(Boolean(cloudConfig.enabled));
      setPendingDeleteId(null);
    }
  }, [studioOpen, studioInitialTab, studioFocusProductId, setStudioFocusProductId, products, cloudConfig]);

  const adminFilteredProducts = useMemo(() => {
    const q = adminSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (adminColFilter !== 'all' && p.collection !== adminColFilter) return false;
      if (adminStockFilter === 'hidden' && p.visible !== false) return false;
      if (adminStockFilter !== 'all' && adminStockFilter !== 'hidden' && p.stockStatus !== adminStockFilter) return false;
      if (q && !`${p.name} ${p.collectionName} ${p.badge}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, adminSearch, adminColFilter, adminStockFilter]);

  const stats = useMemo(
    () => ({
      total: products.length,
      live: products.filter((p) => p.visible !== false && p.stockStatus !== 'sold_out').length,
      soldOut: products.filter((p) => p.stockStatus === 'sold_out').length,
      lowStock: products.filter((p) => p.stockStatus === 'low_stock').length,
      hidden: products.filter((p) => p.visible === false).length,
    }),
    [products]
  );

  if (!studioOpen) return null;

  const handleImportFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      await importBackupJson(String(reader.result));
    };
    reader.readAsText(file);
  };

  const handleCopyBackdoorLink = async () => {
    let url = '#admin';
    try {
      url = `${window.location.origin}${window.location.pathname}#admin`;
    } catch (e) {
      // Ignore
    }
    const ok = await safeCopyText(url);
    if (ok) {
      setCopiedLink(true);
      addToast('Private #admin link copied!');
      window.setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setStudioOpen(false)} />
      <aside className="relative z-10 w-full max-w-4xl bg-[#0F0F0F] border-l border-[#D4AF37]/45 h-full flex flex-col shadow-2xl vntg-slide-right">
        {/* Header */}
        <div className="px-5 py-4 bg-[#0A0A0A] border-b border-[#D4AF37]/30 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D4AF37]">
              Private Backdoor CMS
            </p>
            <h2 className="vntg-serif text-xl sm:text-2xl font-semibold text-[#FAF8F4]">
              {BRAND_NAME} Admin &amp; Media Manager
            </h2>
          </div>
          <button type="button" onClick={() => setStudioOpen(false)} className="p-2 rounded-lg text-[#9A9386] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-2 bg-[#0A0A0A] border-b border-white/10 flex gap-2 overflow-x-auto vntg-no-scrollbar">
          {[
            { id: 'products', label: `Products (${products.length})`, icon: Layers },
            { id: 'site', label: 'Site & Logo', icon: ImageIcon },
            { id: 'collections', label: 'Collections (6)', icon: Grid },
            { id: 'backup', label: 'Cloud & Backup', icon: Database },
            { id: 'settings', label: 'Access & PIN', icon: Key },
          ].map((t) => {
            const IconComp = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setEditorMode(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap border-b-2 transition ${
                  tab === t.id ? 'border-[#D4AF37] text-[#F0CF6E]' : 'border-transparent text-[#8F897D] hover:text-white'
                }`}
              >
                <IconComp className="w-3.5 h-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto vntg-scroll p-4 sm:p-6 space-y-5">
          {tab === 'products' &&
            (editorMode ? (
              <ProductEditorPanel
                editingProduct={editorMode.type === 'edit' ? editorMode.product : null}
                onCancel={() => setEditorMode(null)}
                onDone={() => setEditorMode(null)}
              />
            ) : (
              <div className="space-y-5">
                {/* KPI Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {[
                    { label: 'Total', value: stats.total, color: 'text-[#FAF8F4]' },
                    { label: 'Available', value: stats.live, color: 'text-emerald-400' },
                    { label: 'Low Stock', value: stats.lowStock, color: 'text-[#F0CF6E]' },
                    { label: 'Sold Out', value: stats.soldOut, color: 'text-red-400' },
                    { label: 'Hidden', value: stats.hidden, color: 'text-[#9A9386]' },
                  ].map((k) => (
                    <div key={k.label} className="bg-[#161616] border border-white/10 rounded-xl p-3 text-center">
                      <p className={`text-xl font-bold ${k.color}`}>{k.value}</p>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#8F897D] mt-0.5">{k.label}</p>
                    </div>
                  ))}
                </div>

                {/* Controls Bar */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#8A8377] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={adminSearch}
                      onChange={(e) => setAdminSearch(e.target.value)}
                      placeholder="Search catalog..."
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 focus:border-[#D4AF37] text-xs text-[#FAF8F4] focus:outline-none"
                    />
                  </div>
                  <select
                    value={adminColFilter}
                    onChange={(e) => setAdminColFilter(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs text-[#FAF8F4]"
                  >
                    <option value="all">All Collections</option>
                    {COLLECTIONS.map((col) => (
                      <option key={col.id} value={col.id}>{col.name}</option>
                    ))}
                  </select>
                  <select
                    value={adminStockFilter}
                    onChange={(e) => setAdminStockFilter(e.target.value)}
                    className="px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs text-[#FAF8F4]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="in_stock">In Stock</option>
                    <option value="low_stock">Low Stock</option>
                    <option value="sold_out">Sold Out</option>
                    <option value="hidden">Hidden / Draft</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setEditorMode({ type: 'new' })}
                    className="px-4 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider whitespace-nowrap flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Add Product
                  </button>
                </div>

                {/* Product List */}
                <div className="space-y-3">
                  {adminFilteredProducts.length === 0 ? (
                    <div className="p-10 text-center rounded-2xl bg-[#161616] border border-white/10 text-sm text-[#9A9386]">
                      No products matched your filter.
                    </div>
                  ) : (
                    adminFilteredProducts.map((p) => {
                      const gallery = getProductGallery(p);
                      const cover = gallery[0] || { src: p.images[0], edit: DEFAULT_EDIT };
                      const isHidden = p.visible === false;
                      const confirmDel = pendingDeleteId === p.id;
                      return (
                        <div
                          key={p.id}
                          className={`bg-[#161616] border rounded-2xl p-3 sm:p-4 flex flex-col md:flex-row md:items-center gap-3.5 transition ${
                            isHidden
                              ? 'border-white/10 opacity-70'
                              : p.stockStatus === 'sold_out'
                              ? 'border-red-500/35'
                              : 'border-white/15'
                          }`}
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="w-16 h-20 rounded-xl overflow-hidden bg-black shrink-0 relative">
                              <EditableImage
                                src={cover.src}
                                edit={cover.edit}
                                alt={p.name}
                                showEditControl={false}
                                containerClassName="w-full h-full"
                              />
                              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-bold text-[#F0CF6E]">
                                {gallery.length}p
                              </span>
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
                                  {p.collectionName}
                                </span>
                                {isHidden && (
                                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-bold uppercase text-[#CFC9BC]">
                                    Hidden
                                  </span>
                                )}
                                {p.featured && (
                                  <span className="px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[9px] font-bold uppercase text-[#FCF6BA]">
                                    Featured
                                  </span>
                                )}
                              </div>
                              <p className="text-sm font-semibold text-[#FAF8F4] truncate mt-0.5">{p.name}</p>
                              <p className="text-xs font-bold text-[#F0CF6E] mt-0.5">{formatPrice(p.priceNgn, 'NGN')}</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <select
                              aria-label={`Stock status for ${p.name}`}
                              value={p.stockStatus}
                              onChange={(e) => setProductStockStatus(p.id, e.target.value)}
                              className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border cursor-pointer focus:outline-none ${
                                p.stockStatus === 'sold_out'
                                  ? 'bg-red-950/70 border-red-400/70 text-red-200'
                                  : p.stockStatus === 'low_stock'
                                  ? 'bg-[#2E2005] border-[#D4AF37] text-[#FCF6BA]'
                                  : 'bg-emerald-950/70 border-emerald-400/60 text-emerald-200'
                              }`}
                            >
                              <option value="in_stock" className="bg-[#121212] text-white">In Stock</option>
                              <option value="low_stock" className="bg-[#121212] text-white">Low Stock</option>
                              <option value="sold_out" className="bg-[#121212] text-white">Sold Out</option>
                            </select>

                            <button
                              type="button"
                              onClick={() => toggleProductVisibility(p.id)}
                              title={isHidden ? 'Show on Store' : 'Hide from Store'}
                              className="p-2 rounded-xl border border-white/15 text-[#CFC9BC] hover:border-[#D4AF37] hover:text-[#F0CF6E]"
                            >
                              {isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>

                            <button
                              type="button"
                              onClick={() => setEditorMode({ type: 'edit', product: p })}
                              className="px-3 py-2 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/50 text-[#F0CF6E] hover:bg-[#D4AF37] hover:text-[#0A0A0A] text-[11px] font-bold flex items-center gap-1 transition"
                            >
                              <Edit3 className="w-3.5 h-3.5" /> Edit / Photos
                            </button>

                            {!confirmDel ? (
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(p.id)}
                                title="Delete product"
                                className="p-2 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/15"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            ) : (
                              <div className="inline-flex items-center gap-1 bg-red-950/70 border border-red-500/50 rounded-xl p-1">
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await deleteProduct(p.id);
                                    setPendingDeleteId(null);
                                  }}
                                  className="px-2 py-1 rounded-lg bg-red-600 text-white text-[10px] font-bold"
                                >
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteId(null)}
                                  className="px-2 py-1 text-[10px] text-white/80"
                                >
                                  Cancel
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            ))}

          {tab === 'site' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.keys(SITE_SLOTS_DEFAULT).map((slotKey) => {
                const slot = getSlot(slotKey);
                return (
                  <div key={slotKey} className="bg-[#161616] border border-white/10 rounded-2xl overflow-hidden flex flex-col">
                    <div className="aspect-[16/10] bg-[#0A0A0A] relative overflow-hidden">
                      <EditableImage
                        src={slot.src}
                        edit={slot.edit}
                        alt={slot.label}
                        showEditControl={false}
                        containerClassName="w-full h-full"
                        objectFit={slotKey === 'brand.logo' ? 'contain' : 'cover'}
                        className={slotKey === 'brand.logo' ? 'p-3' : ''}
                      />
                      {slot.isCustom && (
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#D4AF37] text-[#0A0A0A] text-[10px] font-bold uppercase">
                          Edited
                        </span>
                      )}
                    </div>
                    <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                      <p className="text-xs font-semibold text-[#FAF8F4]">{slot.label}</p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditorForSlot(slotKey)}
                          className="flex-1 py-2 rounded-lg vntg-btn-gold text-[11px] font-bold flex items-center justify-center gap-1"
                        >
                          <Edit3 className="w-3 h-3" /> Edit Photo
                        </button>
                        {slot.isCustom && (
                          <button
                            type="button"
                            onClick={() => resetSlot(slotKey)}
                            title="Restore original"
                            className="p-2 rounded-lg border border-white/15 text-[#C8C2B6] hover:border-[#D4AF37]"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'collections' && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {COLLECTIONS.map((col) => {
                const slot = getSlot(col.slotKey);
                return (
                  <div key={col.id} className="bg-[#161616] border border-white/10 rounded-2xl overflow-hidden flex flex-col">
                    <div className="aspect-[4/3] bg-[#0A0A0A] relative overflow-hidden">
                      <EditableImage
                        src={slot.src}
                        edit={slot.edit}
                        alt={col.name}
                        showEditControl={false}
                        containerClassName="w-full h-full"
                      />
                    </div>
                    <div className="p-3.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#FAF8F4]">{col.name}</p>
                        <p className="text-[11px] text-[#9A9386]">
                          {products.filter((p) => p.collection === col.id).length} piece(s)
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openEditorForSlot(col.slotKey)}
                        className="px-3 py-2 rounded-lg vntg-btn-gold text-[11px] font-bold flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" /> Edit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'backup' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-[#161616] border border-[#D4AF37]/30 space-y-2">
                <div className="flex items-center gap-2 text-[#F0CF6E] text-sm font-bold">
                  <Database className="w-4 h-4" /> Storage Mode:{' '}
                  {storageMode === 'cloud' ? 'Firebase REST Cloud + Local IndexedDB' : 'High-Capacity Local IndexedDB'}
                </div>
                <p className="text-xs text-[#ABA599] leading-relaxed">
                  Every new product, deleted item, sold-out toggle, edited price, and uploaded photo is saved inside IndexedDB and backed up cleanly inside a single JSON file. Use Cloud Sync below to sync edits live between your phone and your client&apos;s phone.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={exportBackupJson}
                  className="py-3 px-4 rounded-xl vntg-btn-gold text-xs font-bold flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Export Full Store Backup JSON
                </button>
                <div>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleImportFile(f);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => importInputRef.current && importInputRef.current.click()}
                    className="w-full py-3 px-4 rounded-xl border border-[#D4AF37] text-[#F0CF6E] hover:bg-[#D4AF37]/10 text-xs font-bold flex items-center justify-center gap-2"
                  >
                    <Upload className="w-4 h-4" /> Import Backup JSON
                  </button>
                </div>
              </div>

              {/* Optional Zero-SDK Firebase Firestore REST Sync */}
              <div className="p-4 rounded-2xl bg-[#161616] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                    <Cloud className="w-4 h-4" /> Live Cloud Sync (Optional Firebase)
                  </div>
                  <span className="text-[11px] text-[#ABA599] capitalize">{syncStatus}</span>
                </div>
                <p className="text-xs text-[#9A9386] leading-relaxed">
                  Paste your Firebase Project ID (with read/write rules on <code className="text-[#F0CF6E]">vntg_media_public</code>) so shoppers everywhere instantly see your client&apos;s new photos, new drops, and sold-out updates.
                </p>
                <div className="space-y-2.5">
                  <input
                    type="text"
                    value={cloudProjectId}
                    onChange={(e) => setCloudProjectId(e.target.value)}
                    placeholder="Firebase Project ID (e.g. vntg-store-123)"
                    className="w-full px-3 py-2 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs text-[#FAF8F4] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={cloudApiKey}
                    onChange={(e) => setCloudApiKey(e.target.value)}
                    placeholder="Firebase Web API Key (optional)"
                    className="w-full px-3 py-2 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs text-[#FAF8F4] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <label className="flex items-center gap-2 text-xs text-[#DDD7CA] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={cloudEnabled}
                      onChange={(e) => setCloudEnabled(e.target.checked)}
                      className="accent-[#D4AF37]"
                    />
                    Enable live Cloud Sync
                  </label>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        saveCloudConfig({
                          projectId: cloudProjectId,
                          apiKey: cloudApiKey,
                          enabled: cloudEnabled,
                        })
                      }
                      className="px-4 py-2 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37] text-[#FCF6BA] text-xs font-bold"
                    >
                      Save Cloud Config
                    </button>
                    {cloudConfig.enabled && (
                      <>
                        <button
                          type="button"
                          onClick={manualCloudPull}
                          className="px-3 py-2 rounded-xl border border-white/15 text-xs text-[#FAF8F4] hover:border-[#D4AF37]"
                        >
                          Pull Cloud
                        </button>
                        <button
                          type="button"
                          onClick={manualCloudPush}
                          className="px-3 py-2 rounded-xl border border-white/15 text-xs text-[#FAF8F4] hover:border-[#D4AF37]"
                        >
                          Push Cloud
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-[#1A1610] border border-[#D4AF37]/30 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F0CF6E]">Reset Catalog Only</p>
                  {!confirmResetCatalog ? (
                    <button
                      type="button"
                      onClick={() => setConfirmResetCatalog(true)}
                      className="px-3.5 py-2 rounded-xl border border-[#D4AF37]/40 text-[#F0CF6E] hover:bg-[#D4AF37]/10 text-xs font-semibold"
                    >
                      Restore Default 18 Pieces
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={async () => {
                          await resetCatalogToDefault();
                          setConfirmResetCatalog(false);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] text-xs font-bold"
                      >
                        Confirm Reset
                      </button>
                      <button type="button" onClick={() => setConfirmResetCatalog(false)} className="px-2 py-1 text-xs text-white/80">
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-[#1A0E0E] border border-red-500/30 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-red-400">Factory Reset All</p>
                  {!confirmResetAll ? (
                    <button
                      type="button"
                      onClick={() => setConfirmResetAll(true)}
                      className="px-3.5 py-2 rounded-xl border border-red-500/40 text-red-300 hover:bg-red-500/15 text-xs font-semibold"
                    >
                      Reset Catalog + All Photos
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={async () => {
                          await resetAllMedia();
                          setConfirmResetAll(false);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
                      >
                        Yes, Reset All
                      </button>
                      <button type="button" onClick={() => setConfirmResetAll(false)} className="px-2 py-1 text-xs text-white/80">
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-[#161616] border border-[#D4AF37]/35 space-y-3">
                <h3 className="text-sm font-bold text-[#F0CF6E]">How to Open This Backdoor Anytime</h3>
                <p className="text-xs text-[#ABA599] leading-relaxed">
                  There are <strong className="text-white">zero visible edit or admin buttons</strong> on the public storefront. Give only yourself and your client these 3 private entry methods:
                </p>
                <div className="grid sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-1.5">
                    <p className="font-bold text-[#D4AF37]">1. Secret Link</p>
                    <p className="text-[#CFC9BC]">Add <code className="text-[#FCF6BA]">#admin</code> to the end of your website URL.</p>
                    <button
                      type="button"
                      onClick={handleCopyBackdoorLink}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F0CF6E] hover:underline pt-1"
                    >
                      {copiedLink ? <Check className="w-3 h-3" /> : <Link2 className="w-3 h-3" />}
                      {copiedLink ? 'Copied!' : 'Copy #admin link'}
                    </button>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-1.5">
                    <p className="font-bold text-[#D4AF37]">2. Keyboard Shortcut</p>
                    <p className="text-[#CFC9BC]">Press <code className="text-[#FCF6BA]">Ctrl + Shift + A</code> (or <code className="text-[#FCF6BA]">Cmd + Shift + A</code> on Mac).</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 space-y-1.5">
                    <p className="font-bold text-[#D4AF37]">3. Mobile Secret Tap</p>
                    <p className="text-[#CFC9BC]">
                      Tap the footer copyright line (<code className="text-[#FCF6BA]">© {new Date().getFullYear()} {BRAND_NAME}...</code>) <strong className="text-white">5 times quickly</strong>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#161616] border border-white/10 space-y-4">
                <h3 className="text-sm font-bold text-[#F0CF6E]">Change Backdoor PIN</h3>
                <p className="text-xs text-[#ABA599] leading-relaxed">
                  Default PIN is <code className="text-[#FCF6BA]">{DEFAULT_PIN}</code>. Set a private PIN before handing the site to your client.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (updatePin(pinDraft)) setPinDraft('');
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="password"
                    value={pinDraft}
                    onChange={(e) => setPinDraft(e.target.value)}
                    placeholder="Enter new PIN (min 4 chars)"
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-sm text-[#FAF8F4] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <button type="submit" className="px-5 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold">
                    Update PIN
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

/* ============================================================================
   11. PAGES (Home, Shop, Collections, Product, About, Contact, Cart, Checkout)
============================================================================ */
const HomePage = ({ navigate, onOpenCart }) => {
  const { getSlot, visibleProducts } = useMedia();
  const heroSlot = getSlot('hero.main');
  const aboutSlot = getSlot('about.editorial');
  const lb1 = getSlot('lookbook.one');
  const lb2 = getSlot('lookbook.two');
  const lb3 = getSlot('lookbook.three');
  const tiktokSlot = getSlot('tiktok.banner');

  const featuredProducts = useMemo(() => {
    const feat = visibleProducts.filter((p) => p.featured);
    return feat.length > 0 ? feat : visibleProducts.slice(0, 6);
  }, [visibleProducts]);

  return (
    <div className="space-y-0">
      {/* FULL-BLEED MALE EDITORIAL HERO */}
      <section className="relative min-h-[82vh] sm:min-h-[88vh] bg-[#0A0A0A] overflow-hidden flex items-end sm:items-center">
        <div className="absolute inset-0">
          <EditableImage
            src={heroSlot.src}
            edit={heroSlot.edit}
            alt="VNTG Luxury Menswear Hero"
            slotKey="hero.main"
            containerClassName="w-full h-full"
            className="vntg-kenburns"
            fallbackTitle="VINTAGE BUT NEXT GEN"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-[#0A0A0A]/30 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-transparent pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-2xl space-y-6 vntg-fade-up">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0A0A0A]/70 border border-[#D4AF37]/60 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#F0CF6E]" />
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#FCF6BA]">
                Elegance · Fashion · Quality
              </span>
            </div>

            <h1 className="vntg-serif text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#FAF8F4] leading-[1.06] tracking-tight">
              VINTAGE BUT <br />
              <span className="vntg-gold-text">NEXT GEN</span>
            </h1>

            <p className="text-sm sm:text-lg text-[#DDD7CA] max-w-xl leading-relaxed">
              {BRAND_TAGLINE} Quality, elegance, and affordability crafted to make dressing well effortless for the modern man.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="px-7 py-4 rounded-xl vntg-btn-gold text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center gap-2 shadow-xl"
              >
                Shop Collection <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('collections')}
                className="px-7 py-4 rounded-xl bg-[#0A0A0A]/55 backdrop-blur-sm border border-[#D4AF37]/70 text-[#FCF6BA] hover:bg-[#D4AF37]/15 text-xs sm:text-sm font-bold uppercase tracking-wider transition"
              >
                Explore Lookbook
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MOTTO RIBBON */}
      <section className="bg-[#111111] border-y border-[#D4AF37]/30 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {[
            { title: 'Elegance', desc: 'Clean silhouettes with timeless confidence.' },
            { title: 'Fashion', desc: 'Curated drops across 6 signature categories.' },
            { title: 'Quality', desc: 'Heavyweight fabrics & refined gold detailing.' },
          ].map((p) => (
            <div key={p.title} className="space-y-1">
              <p className="vntg-serif text-lg font-semibold text-[#F0CF6E]">{p.title}</p>
              <p className="text-xs text-[#C8C2B6]">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 COLLECTIONS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Shop By Category"
          title="The Six VNTG™ Collections"
          subtitle="Built around the essentials and statement pieces every confident wardrobe demands."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {COLLECTIONS.map((col) => {
            const slot = getSlot(col.slotKey);
            const colCount = visibleProducts.filter((p) => p.collection === col.id).length;
            return (
              <div
                key={col.id}
                onClick={() => navigate('shop', { category: col.id })}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#121212] cursor-pointer border border-[#E2DACB] hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-xl"
              >
                <EditableImage
                  src={slot.src}
                  edit={slot.edit}
                  alt={col.name}
                  slotKey={col.slotKey}
                  containerClassName="w-full h-full"
                  className="group-hover:scale-105"
                  fallbackTitle={col.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/25 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 p-6 pointer-events-none">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
                    {colCount} {colCount === 1 ? 'Piece' : 'Pieces'}
                  </span>
                  <h3 className="vntg-serif text-2xl font-semibold text-[#FAF8F4] mt-1 group-hover:text-[#FCF6BA] transition">
                    {col.name}
                  </h3>
                  <p className="text-xs text-[#CFC9BC] mt-1 line-clamp-2">{col.tagline}</p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F0CF6E]">
                    Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURED PIECES */}
      <section className="bg-white border-y border-[#ECE6DA] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeading
              eyebrow="Flagship Edit"
              title="Featured Pieces"
              subtitle="Signature best sellers across all six VNTG™ collections."
            />
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="self-start md:self-auto mb-10 px-5 py-2.5 rounded-xl bg-[#0A0A0A] text-[#F0CF6E] hover:bg-[#1E1E1E] border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition"
            >
              Shop All {visibleProducts.length} Pieces <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 6).map((p) => (
              <ProductCard key={p.id} product={p} navigate={navigate} onQuickAdded={onOpenCart} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT MANIFESTO SPLIT */}
      <section className="bg-[#0A0A0A] text-[#FAF8F4] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#D4AF37]/35">
              <EditableImage
                src={aboutSlot.src}
                edit={aboutSlot.edit}
                alt="About VNTG Menswear"
                slotKey="about.editorial"
                containerClassName="w-full h-full"
                fallbackTitle="ABOUT VNTG™"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About VNTG™"
              title="More Than Clothing — A Statement of Legacy"
              light
            />
            <div className="space-y-4 text-sm sm:text-base text-[#D4CEC2] leading-relaxed -mt-4">
              <p>{ABOUT_PARAGRAPHS[0]}</p>
              <p>{ABOUT_PARAGRAPHS[1]}</p>
              <p className="vntg-serif text-xl font-semibold text-[#F0CF6E] pt-1">
                {ABOUT_PARAGRAPHS[2]} <br /> {ABOUT_PARAGRAPHS[3]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('about')}
              className="px-6 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
            >
              Read Our Story <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* LOOKBOOK TRIPLE HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Editorial Lookbook"
          title="Styled for Confidence"
          subtitle="From structured leather bombers and baggy raw denim to gold skeleton timepieces."
          centered
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { slot: lb1, key: 'lookbook.one', title: 'Tailored Street', cta: 'jackets' },
            { slot: lb2, key: 'lookbook.two', title: 'Leather & Gold', cta: 'jackets' },
            { slot: lb3, key: 'lookbook.three', title: 'Legacy Timepieces', cta: 'wristwatches' },
          ].map((item) => (
            <div
              key={item.key}
              onClick={() => navigate('shop', { category: item.cta })}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#121212] border border-[#E7E1D5] hover:border-[#D4AF37] cursor-pointer transition shadow-sm"
            >
              <EditableImage
                src={item.slot.src}
                edit={item.slot.edit}
                alt={item.title}
                slotKey={item.key}
                containerClassName="w-full h-full"
                className="group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 p-5 pointer-events-none">
                <h3 className="vntg-serif text-xl font-semibold text-[#FAF8F4]">{item.title}</h3>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F0CF6E] mt-1">
                  Shop The Look →
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIKTOK COMMUNITY BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="relative rounded-3xl overflow-hidden bg-[#0A0A0A] border border-[#D4AF37]/40 min-h-[280px] flex items-center">
          <div className="absolute inset-0 opacity-45">
            <EditableImage
              src={tiktokSlot.src}
              edit={tiktokSlot.edit}
              alt="VNTG TikTok Community"
              slotKey="tiktok.banner"
              containerClassName="w-full h-full"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/40 pointer-events-none" />
          <div className="relative z-10 p-8 sm:p-12 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 text-[#F0CF6E] text-xs font-bold uppercase tracking-[0.24em]">
              <TikTokIcon className="w-4 h-4" /> Official TikTok
            </div>
            <h2 className="vntg-serif text-3xl sm:text-4xl font-semibold text-[#FAF8F4]">
              Follow {TIKTOK_HANDLE} for Live Drops &amp; Styling
            </h2>
            <p className="text-sm text-[#CFC9BC] leading-relaxed">
              See close-up fabric reveals, unboxing clips, and outfit inspiration directly from the VNTG™ studio.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                <TikTokIcon className="w-4 h-4" /> Watch on TikTok
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl border border-[#D4AF37]/60 text-[#FCF6BA] hover:bg-[#D4AF37]/10 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ShopPage = ({ navigate, initialParams = {}, onOpenCart }) => {
  const { currency } = useStore();
  const { visibleProducts } = useMedia();
  const priceCeiling = useMemo(() => {
    const highest = visibleProducts.reduce((max, p) => Math.max(max, p.priceNgn || 0), 200000);
    return Math.ceil(highest / 10000) * 10000;
  }, [visibleProducts]);

  const [selectedCategory, setSelectedCategory] = useState(initialParams.category || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [maxPriceNgn, setMaxPriceNgn] = useState(priceCeiling);
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setMaxPriceNgn((prev) => (prev > priceCeiling ? priceCeiling : Math.max(prev, priceCeiling)));
  }, [priceCeiling]);

  useEffect(() => {
    if (initialParams && initialParams.category) {
      setSelectedCategory(initialParams.category);
    }
  }, [initialParams]);

  const allSizes = useMemo(() => {
    const set = new Set();
    visibleProducts.forEach((p) => {
      if (selectedCategory === 'all' || p.collection === selectedCategory) {
        p.sizes.forEach((s) => set.add(s));
      }
    });
    return Array.from(set);
  }, [selectedCategory, visibleProducts]);

  const allColors = useMemo(() => {
    const set = new Set();
    visibleProducts.forEach((p) => {
      if (selectedCategory === 'all' || p.collection === selectedCategory) {
        p.colors.forEach((c) => set.add(c));
      }
    });
    return Array.from(set);
  }, [selectedCategory, visibleProducts]);

  const toggleArr = (setter, val) =>
    setter((prev) => (prev.includes(val) ? prev.filter((i) => i !== val) : [...prev, val]));

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPriceNgn(priceCeiling);
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = visibleProducts.filter((p) => {
      if (selectedCategory !== 'all' && p.collection !== selectedCategory) return false;
      if (q && !`${p.name} ${p.collectionName} ${p.description}`.toLowerCase().includes(q)) return false;
      if (p.priceNgn > maxPriceNgn) return false;
      if (selectedSizes.length > 0 && !selectedSizes.some((s) => p.sizes.includes(s))) return false;
      if (selectedColors.length > 0 && !selectedColors.some((c) => p.colors.includes(c))) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceNgn - b.priceNgn);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceNgn - a.priceNgn);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [visibleProducts, selectedCategory, searchQuery, maxPriceNgn, selectedSizes, selectedColors, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    selectedSizes.length > 0 ||
    selectedColors.length > 0 ||
    maxPriceNgn < priceCeiling;

  const filterPanelContent = (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F0F]">Max Price</h4>
          <span className="text-xs font-bold text-[#9A7B2C]">{formatPrice(maxPriceNgn, currency)}</span>
        </div>
        <input
          type="range"
          min={20000}
          max={priceCeiling}
          step={5000}
          value={Math.min(maxPriceNgn, priceCeiling)}
          onChange={(e) => setMaxPriceNgn(Number(e.target.value))}
          className="w-full accent-[#D4AF37]"
        />
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F0F] mb-2.5">Collection</h4>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedSizes([]);
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition ${
              selectedCategory === 'all' ? 'bg-[#0A0A0A] text-[#F0CF6E]' : 'text-[#4F4A40] hover:bg-[#EFECE5]'
            }`}
          >
            All Collections ({visibleProducts.length})
          </button>
          {COLLECTIONS.map((col) => {
            const count = visibleProducts.filter((p) => p.collection === col.id).length;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(col.id);
                  setSelectedSizes([]);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition ${
                  selectedCategory === col.id ? 'bg-[#0A0A0A] text-[#F0CF6E]' : 'text-[#4F4A40] hover:bg-[#EFECE5]'
                }`}
              >
                {col.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F0F] mb-2.5">Size</h4>
        <div className="flex flex-wrap gap-1.5">
          {allSizes.map((sz) => {
            const active = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleArr(setSelectedSizes, sz)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition ${
                  active
                    ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]'
                    : 'bg-white text-[#3F3B34] border-[#DDD6C8] hover:border-[#D4AF37]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F0F0F] mb-2.5">Color</h4>
        <div className="flex flex-wrap gap-2">
          {allColors.map((col) => {
            const active = selectedColors.includes(col);
            return (
              <button
                key={col}
                type="button"
                onClick={() => toggleArr(setSelectedColors, col)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition ${
                  active
                    ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]'
                    : 'bg-white text-[#3F3B34] border-[#DDD6C8] hover:border-[#D4AF37]'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full border border-black/20" style={{ backgroundColor: COLOR_HEX[col] || '#555' }} />
                {col}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full py-2.5 rounded-xl border border-[#D4AF37] text-xs font-bold text-[#9A7B2C] hover:bg-[#D4AF37]/10 transition"
        >
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <SectionHeading
        eyebrow="The Collection"
        title={selectedCategory === 'all' ? `Shop All ${BRAND_NAME}` : COLLECTION_MAP[selectedCategory]?.name || 'Shop'}
        subtitle={
          selectedCategory === 'all'
            ? 'Browse every available luxury menswear piece — refined silhouettes, bold presence.'
            : COLLECTION_MAP[selectedCategory]?.tagline
        }
      />

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto vntg-no-scrollbar pb-3 mb-6">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory('all');
            setSelectedSizes([]);
          }}
          className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition ${
            selectedCategory === 'all'
              ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]'
              : 'bg-white text-[#4F4A40] border-[#E0D9CA] hover:border-[#D4AF37]'
          }`}
        >
          All ({visibleProducts.length})
        </button>
        {COLLECTIONS.map((col) => (
          <button
            key={col.id}
            type="button"
            onClick={() => {
              setSelectedCategory(col.id);
              setSelectedSizes([]);
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition ${
              selectedCategory === col.id
                ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]'
                : 'bg-white text-[#4F4A40] border-[#E0D9CA] hover:border-[#D4AF37]'
            }`}
          >
            {col.name}
          </button>
        ))}
      </div>

      {/* Search + Sort Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8A8377] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pieces by name, material, or category..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#E0D9CA] focus:border-[#D4AF37] text-sm focus:outline-none"
          />
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden px-4 py-3 rounded-xl bg-white border border-[#E0D9CA] text-xs font-bold flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#9A7B2C]" /> Filters
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 rounded-xl bg-white border border-[#E0D9CA] focus:border-[#D4AF37] text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-white border border-[#E7E1D5] rounded-2xl p-5 sticky top-24">
          <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[#F0EAE0]">
            <Filter className="w-4 h-4 text-[#9A7B2C]" />
            <h3 className="text-xs font-bold uppercase tracking-[0.22em]">Filters</h3>
          </div>
          {filterPanelContent}
        </aside>

        <div className="lg:col-span-9">
          <p className="text-xs font-semibold text-[#6A6459] mb-4">
            Showing <strong className="text-[#0F0F0F]">{filteredProducts.length}</strong> piece(s)
          </p>
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E7E1D5] p-12 text-center space-y-4">
              <p className="vntg-serif text-2xl text-[#0F0F0F]">No matching pieces found</p>
              <p className="text-sm text-[#6A6459]">Try loosening your filters or browsing another collection.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-6 py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map((p) => (
                <ProductCard key={p.id} product={p} navigate={navigate} onQuickAdded={onOpenCart} />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          <div className="fixed inset-0 bg-black/70" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative z-10 w-80 max-w-[85vw] bg-[#FAF8F4] h-full p-5 overflow-y-auto vntg-slide-right flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#E2DACB]">
                <h3 className="text-sm font-bold uppercase tracking-wider">Filter Products</h3>
                <button type="button" onClick={() => setMobileFilterOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              {filterPanelContent}
            </div>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CollectionsPage = ({ navigate }) => {
  const { getSlot, visibleProducts } = useMedia();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <SectionHeading
        eyebrow="Curated Categories"
        title="Collections"
        subtitle="Six cohesive pillars bridging timeless vintage character and next-gen menswear luxury."
      />
      <div className="space-y-8">
        {COLLECTIONS.map((col, idx) => {
          const slot = getSlot(col.slotKey);
          const colProducts = visibleProducts.filter((p) => p.collection === col.id);
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={col.id}
              className="grid lg:grid-cols-12 bg-white border border-[#E7E1D5] rounded-3xl overflow-hidden shadow-sm hover:border-[#D4AF37] transition"
            >
              <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                <div className="aspect-[4/4] sm:aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]">
                  <EditableImage
                    src={slot.src}
                    edit={slot.edit}
                    alt={col.name}
                    slotKey={col.slotKey}
                    containerClassName="w-full h-full"
                    fallbackTitle={col.name}
                  />
                </div>
              </div>
              <div className={`lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#9A7B2C]">
                  Collection 0{idx + 1} · {colProducts.length} {colProducts.length === 1 ? 'Piece' : 'Pieces'}
                </span>
                <h3 className="vntg-serif text-3xl sm:text-4xl font-semibold text-[#0F0F0F]">
                  {col.name}
                </h3>
                <p className="text-sm sm:text-base text-[#5A554B] leading-relaxed max-w-xl">
                  {col.tagline}
                </p>
                <div className="flex flex-wrap gap-2">
                  {colProducts.slice(0, 3).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => navigate('product', { slug: p.slug })}
                      className="px-3 py-1.5 rounded-full bg-[#FAF8F4] border border-[#E2DACB] hover:border-[#D4AF37] text-xs font-semibold text-[#2E2B26] transition"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('shop', { category: col.id })}
                    className="px-6 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    Shop {col.name} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ProductDetailPage = ({ slug, navigate, onOpenCart, onOpenSizeGuide }) => {
  const { currency, addToCart, wishlist, toggleWishlist } = useStore();
  const { products, visibleProducts, getProductGallery, editMode, openEditorForGalleryItem, requestStudioOpen } = useMedia();

  const product = useMemo(
    () => products.find((p) => p.slug === slug) || visibleProducts[0] || products[0],
    [slug, products, visibleProducts]
  );

  const gallery = product ? getProductGallery(product) : [];
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedSize(product?.sizes?.[0] || '');
    setSelectedColor(product?.colors?.[0] || '');
    setQty(1);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <p className="vntg-serif text-3xl text-[#0F0F0F]">No products currently listed</p>
        <button type="button" onClick={() => navigate('home')} className="px-6 py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase">
          Return Home
        </button>
      </div>
    );
  }

  const activeFrame = gallery[activeImgIdx] || gallery[0] || { src: '', edit: DEFAULT_EDIT };
  const isSaved = wishlist.includes(product.id);
  const isSoldOut = product.stockStatus === 'sold_out';
  const isLowStock = product.stockStatus === 'low_stock';
  const related = visibleProducts
    .filter((p) => p.collection === product.collection && p.id !== product.id)
    .slice(0, 3);

  const handleOrderThisNow = () => {
    if (isSoldOut) {
      const restockMsg = buildWhatsAppRestockMessage({
        product,
        size: selectedSize,
        color: selectedColor,
      });
      try {
        window.open(getWhatsAppUrl(restockMsg), '_blank', 'noopener,noreferrer');
      } catch (e) {
        // Ignore popup error
      }
      return;
    }
    const totalFormatted = formatPrice(product.priceNgn * qty, currency);
    const msg = buildWhatsAppOrderMessage({
      items: [
        {
          name: product.name,
          collectionName: product.collectionName,
          priceNgn: product.priceNgn,
          size: selectedSize,
          color: selectedColor,
          qty,
        },
      ],
      customer: null,
      totalFormatted,
      currencyCode: currency,
    });
    try {
      window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    } catch (e) {
      // Ignore popup error
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A6459]">
        <button type="button" onClick={() => navigate('home')} className="hover:text-[#9A7B2C]">Home</button>
        <span>/</span>
        <button type="button" onClick={() => navigate('shop', { category: product.collection })} className="hover:text-[#9A7B2C]">
          {product.collectionName}
        </button>
        <span>/</span>
        <span className="text-[#0F0F0F] font-semibold truncate">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#121212] border border-[#E7E1D5]">
            <EditableImage
              src={activeFrame.src}
              edit={activeFrame.edit}
              alt={product.name}
              containerClassName="w-full h-full"
              className={isSoldOut ? 'opacity-75 grayscale-[35%]' : ''}
              onEdit={() => openEditorForGalleryItem(product, activeImgIdx)}
            />
            {isSoldOut ? (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0A0A0A]/95 border border-red-400/70 text-red-200 text-[10px] font-bold uppercase tracking-wider">
                Sold Out
              </span>
            ) : (
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                {product.badge && (
                  <span className="px-3 py-1 rounded-full bg-[#0A0A0A]/90 border border-[#D4AF37]/60 text-[#F0CF6E] text-[10px] font-bold uppercase tracking-wider">
                    {product.badge}
                  </span>
                )}
                {isLowStock && (
                  <span className="px-3 py-1 rounded-full bg-[#2B1D05]/95 border border-[#D4AF37] text-[#FCF6BA] text-[10px] font-bold uppercase tracking-wider">
                    Low Stock
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto vntg-no-scrollbar pb-1">
            {gallery.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                className={`relative w-20 h-24 rounded-xl overflow-hidden shrink-0 border-2 transition ${
                  activeImgIdx === idx ? 'border-[#D4AF37]' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <EditableImage
                  src={frame.src}
                  edit={frame.edit}
                  alt={`${product.name} view ${idx + 1}`}
                  showEditControl={false}
                  containerClassName="w-full h-full"
                />
              </button>
            ))}
            {editMode && (
              <button
                type="button"
                onClick={() => requestStudioOpen('products', product.id)}
                className="w-20 h-24 rounded-xl border-2 border-dashed border-[#D4AF37]/60 text-[#9A7B2C] hover:bg-[#D4AF37]/10 shrink-0 flex flex-col items-center justify-center gap-1 text-[10px] font-bold"
              >
                <Edit3 className="w-4 h-4" /> Manage
              </button>
            )}
          </div>
        </div>

        {/* Right: Info & Selectors */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#9A7B2C]">
              {product.collectionName}
            </p>
            <h1 className="vntg-serif text-3xl sm:text-4xl font-semibold text-[#0F0F0F] mt-1 leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center justify-between gap-4 mt-3">
              <p className="text-2xl font-bold text-[#0F0F0F]">{formatPrice(product.priceNgn, currency)}</p>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A554B]">
                <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-[#8E877B]">({product.reviewCount})</span>
              </div>
            </div>
            {isSoldOut && (
              <p className="mt-3 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                This piece is currently sold out. Tap below to request restock updates on WhatsApp.
              </p>
            )}
            {isLowStock && (
              <p className="mt-3 text-xs font-semibold text-[#7A5B0B] bg-[#FBF4DF] border border-[#E6C971] rounded-xl px-3 py-2">
                Limited pieces remaining — confirm yours early on WhatsApp.
              </p>
            )}
          </div>

          <p className="text-sm text-[#4F4A40] leading-relaxed">{product.description}</p>

          {/* Color Selector */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F0F0F]">
                Color: <span className="text-[#9A7B2C]">{selectedColor}</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => {
                const active = selectedColor === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition ${
                      active ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]' : 'bg-white text-[#2F2C27] border-[#DCD5C7] hover:border-[#D4AF37]'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: COLOR_HEX[c] || '#555' }} />
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F0F0F]">
                Size: <span className="text-[#9A7B2C]">{selectedSize}</span>
              </span>
              <button
                type="button"
                onClick={() => onOpenSizeGuide(product.collection)}
                className="text-xs font-semibold text-[#9A7B2C] hover:underline inline-flex items-center gap-1"
              >
                <Ruler className="w-3.5 h-3.5" /> Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`min-w-[50px] px-3.5 py-2.5 rounded-xl border text-xs font-bold transition ${
                    selectedSize === s
                      ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]'
                      : 'bg-white text-[#2F2C27] border-[#DCD5C7] hover:border-[#D4AF37]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + CTAs */}
          <div className="space-y-3 pt-2">
            {isSoldOut ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled
                  className="flex-1 py-4 rounded-xl bg-[#E4DFD5] text-[#6A6459] text-xs font-bold uppercase tracking-wider cursor-not-allowed"
                >
                  Currently Sold Out
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label="Save item"
                  className="w-12 h-12 rounded-xl border border-[#DCD5C7] bg-white hover:border-[#D4AF37] flex items-center justify-center shrink-0"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#0F0F0F]'}`} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center rounded-xl border border-[#DCD5C7] bg-white">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 hover:text-[#9A7B2C]">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)} className="p-3 hover:text-[#9A7B2C]">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, selectedSize, selectedColor, qty);
                    onOpenCart();
                  }}
                  className="flex-1 py-4 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider shadow-lg"
                >
                  Add to Bag — {formatPrice(product.priceNgn * qty, currency)}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label="Save item"
                  className="w-12 h-12 rounded-xl border border-[#DCD5C7] bg-white hover:border-[#D4AF37] flex items-center justify-center shrink-0"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#0F0F0F]'}`} />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleOrderThisNow}
              className="w-full py-3.5 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/60 text-[#F0CF6E] hover:bg-[#1A1A1A] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition"
            >
              <MessageCircle className="w-4 h-4" />
              {isSoldOut ? 'Ask About Restock on WhatsApp' : 'Order Directly on WhatsApp'}
            </button>
          </div>

          <div className="bg-white border border-[#E7E1D5] rounded-2xl p-5 space-y-3 text-xs text-[#4F4A40]">
            <div className="flex justify-between gap-4 pb-2.5 border-b border-[#F2ECE1]">
              <span className="font-bold uppercase tracking-wider text-[#0F0F0F]">Fabric / Spec</span>
              <span className="text-right">{product.fabric}</span>
            </div>
            <div className="flex justify-between gap-4 pb-2.5 border-b border-[#F2ECE1]">
              <span className="font-bold uppercase tracking-wider text-[#0F0F0F]">Fit Profile</span>
              <span className="text-right">{product.fit}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="font-bold uppercase tracking-wider text-[#0F0F0F]">Delivery Fee</span>
              <span className="text-right">Confirmed on WhatsApp by location</span>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="pt-6 border-t border-[#E7E1D5]">
          <SectionHeading
            eyebrow="Complete The Look"
            title={`More in ${product.collectionName}`}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} navigate={navigate} onQuickAdded={onOpenCart} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

const AboutPage = ({ navigate }) => {
  const { getSlot } = useMedia();
  const aboutSlot = getSlot('about.editorial');

  return (
    <div className="space-y-16 pb-20">
      <section className="bg-[#0A0A0A] text-[#FAF8F4] py-16 sm:py-24 border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Our Story"
              title="About VNTG™"
              subtitle={BRAND_MOTTO}
              light
            />
            <div className="space-y-4 text-sm sm:text-base text-[#D8D2C6] leading-relaxed">
              <p>{ABOUT_PARAGRAPHS[0]}</p>
              <p>{ABOUT_PARAGRAPHS[1]}</p>
              <p className="vntg-serif text-2xl font-semibold text-[#F0CF6E] pt-2">
                {ABOUT_PARAGRAPHS[2]} <br />
                {ABOUT_PARAGRAPHS[3]}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="px-6 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                Explore Shop <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl border border-[#D4AF37]/60 text-[#FCF6BA] hover:bg-[#D4AF37]/10 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                <TikTokIcon className="w-4 h-4" /> {TIKTOK_HANDLE}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl">
              <EditableImage
                src={aboutSlot.src}
                edit={aboutSlot.edit}
                alt="VNTG About Editorial"
                slotKey="about.editorial"
                containerClassName="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Pillars"
          title={BRAND_MOTTO}
          subtitle="Every VNTG™ drop is measured against three uncompromising standards."
          centered
        />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { num: '01', title: 'Elegance', text: 'Obsidian-and-gold sophistication designed for quiet presence rather than loud gimmicks.' },
            { num: '02', title: 'Fashion', text: 'Forward-thinking silhouettes spanning Baggy Jeans, Outerwear Polos, T-Shirts, Wristwatches, Footwear, and Jackets.' },
            { num: '03', title: 'Quality', text: 'Dense cottons, heavy denim, brushed metallic hardware, and reliable construction built to last.' },
          ].map((item) => (
            <div key={item.num} className="bg-white border border-[#E7E1D5] rounded-2xl p-7 space-y-3 hover:border-[#D4AF37] transition">
              <span className="vntg-serif text-3xl font-semibold text-[#D4AF37]">{item.num}</span>
              <h3 className="vntg-serif text-2xl font-semibold text-[#0F0F0F]">{item.title}</h3>
              <p className="text-sm text-[#5A554B] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ContactPage = () => {
  const { addToast } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('Order Inquiry');
  const [message, setMessage] = useState('');

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      addToast('Please enter your name and message.', 'error');
      return;
    }
    const text = [
      `Hello ${BRAND_NAME}!`,
      `*Subject:* ${topic}`,
      `*Name:* ${name.trim()}`,
      phone.trim() ? `*Phone:* ${phone.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n');
    try {
      window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
      addToast('Opening WhatsApp chat...');
    } catch (err) {
      safeCopyText(text);
      addToast('Message copied! Send it to ' + WHATSAPP_DISPLAY);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <SectionHeading
        eyebrow="Get In Touch"
        title={`Contact ${BRAND_NAME}`}
        subtitle="Reach us directly on WhatsApp or connect with our latest styling drops on TikTok."
        centered
      />

      <div className="grid md:grid-cols-2 gap-6">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#0A0A0A] text-[#FAF8F4] border border-[#D4AF37]/45 rounded-3xl p-8 space-y-4 hover:border-[#FCF6BA] transition block"
        >
          <div className="w-12 h-12 rounded-2xl vntg-gold-gradient flex items-center justify-center text-[#0A0A0A]">
            <MessageCircle className="w-6 h-6" />
          </div>
          <h3 className="vntg-serif text-2xl font-semibold">WhatsApp Concierge</h3>
          <p className="text-sm text-[#CFC9BC] leading-relaxed">
            Direct ordering, sizing recommendations, availability checks, and delivery fee confirmation.
          </p>
          <p className="text-base font-bold text-[#F0CF6E]">{WHATSAPP_DISPLAY}</p>
        </a>

        <a
          href={TIKTOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white border border-[#E7E1D5] hover:border-[#D4AF37] rounded-3xl p-8 space-y-4 transition block"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#0A0A0A] text-[#F0CF6E] flex items-center justify-center">
            <TikTokIcon className="w-6 h-6" />
          </div>
          <h3 className="vntg-serif text-2xl font-semibold text-[#0F0F0F]">Official TikTok</h3>
          <p className="text-sm text-[#5A554B] leading-relaxed">
            Follow for outfit reels, fresh collection drops, close-up fabric quality showcases, and live updates.
          </p>
          <p className="text-base font-bold text-[#9A7B2C]">{TIKTOK_HANDLE}</p>
        </a>
      </div>

      <form
        onSubmit={handleSendWhatsApp}
        className="bg-white border border-[#E7E1D5] rounded-3xl p-6 sm:p-10 space-y-5 shadow-sm"
      >
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9A7B2C]">Quick Message</p>
          <h3 className="vntg-serif text-2xl font-semibold text-[#0F0F0F]">Send Us a WhatsApp Inquiry</h3>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] focus:border-[#D4AF37] text-sm focus:outline-none"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone / WhatsApp (Optional)"
            className="px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] focus:border-[#D4AF37] text-sm focus:outline-none"
          />
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] focus:border-[#D4AF37] text-sm focus:outline-none"
          >
            <option>Order Inquiry</option>
            <option>Sizing Advice</option>
            <option>Availability Check</option>
            <option>Brand Collaboration</option>
          </select>
        </div>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what piece you are interested in or how we can help..."
          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] focus:border-[#D4AF37] text-sm focus:outline-none resize-none"
        />
        <button
          type="submit"
          className="px-8 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" /> Continue on WhatsApp
        </button>
      </form>
    </div>
  );
};

const CartPage = ({ navigate }) => {
  const { cart, cartTotalNgn, currency, updateCartQty, removeFromCart } = useStore();
  const { getProductGallery, products } = useMedia();
  const totalFormatted = formatPrice(cartTotalNgn, currency);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <SectionHeading eyebrow="Shopping Bag" title="Your Cart" />

      {cart.length === 0 ? (
        <div className="bg-white border border-[#E7E1D5] rounded-3xl p-12 text-center space-y-5">
          <ShoppingBag className="w-12 h-12 mx-auto text-[#D4AF37]" />
          <p className="vntg-serif text-2xl text-[#0F0F0F]">Your bag is currently empty.</p>
          <button
            type="button"
            onClick={() => navigate('shop')}
            className="px-7 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              const cover = product ? getProductGallery(product)[0] : null;
              return (
                <div key={item.key} className="bg-white border border-[#E7E1D5] rounded-2xl p-4 sm:p-5 flex gap-4">
                  <div
                    onClick={() => navigate('product', { slug: item.slug })}
                    className="w-24 h-28 rounded-xl overflow-hidden bg-[#121212] shrink-0 cursor-pointer"
                  >
                    <EditableImage
                      src={cover ? cover.src : ''}
                      edit={cover ? cover.edit : DEFAULT_EDIT}
                      alt={item.name}
                      showEditControl={false}
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#9A7B2C]">
                          {item.collectionName}
                        </p>
                        <h3 className="text-base font-semibold text-[#0F0F0F]">{item.name}</h3>
                        <p className="text-xs text-[#6A6459] mt-0.5">
                          Size: {item.size} · Color: {item.color}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="p-1.5 text-[#8A8377] hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-xl border border-[#DCD5C7] bg-[#FAF8F4]">
                        <button type="button" onClick={() => updateCartQty(item.key, -1)} className="p-2 hover:text-[#9A7B2C]">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold">{item.qty}</span>
                        <button type="button" onClick={() => updateCartQty(item.key, 1)} className="p-2 hover:text-[#9A7B2C]">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-base font-bold text-[#0F0F0F]">
                        {formatPrice(item.priceNgn * item.qty, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4 bg-white border border-[#E7E1D5] rounded-2xl p-6 space-y-4 sticky top-24">
            <h3 className="vntg-serif text-xl font-semibold text-[#0F0F0F]">Order Summary</h3>
            <div className="space-y-2.5 text-sm border-b border-[#EFECE5] pb-4">
              <div className="flex justify-between">
                <span className="text-[#5A554B]">Subtotal</span>
                <span className="font-semibold">{totalFormatted}</span>
              </div>
              <div className="flex justify-between text-xs text-[#7A7367]">
                <span>Delivery Fee</span>
                <span>Confirmed on WhatsApp</span>
              </div>
            </div>
            <div className="flex justify-between text-base font-bold">
              <span>Total</span>
              <span>{totalFormatted}</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('checkout')}
              className="w-full py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const CheckoutPage = ({ navigate }) => {
  const { cart, cartTotalNgn, currency, clearCart, addToast } = useStore();
  const [customer, setCustomer] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
    notes: '',
  });
  const [copied, setCopied] = useState(false);

  const totalFormatted = formatPrice(cartTotalNgn, currency);

  const orderSummaryText = useMemo(
    () =>
      buildWhatsAppOrderMessage({
        items: cart,
        customer,
        totalFormatted,
        currencyCode: currency,
      }),
    [cart, customer, totalFormatted, currency]
  );

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!customer.fullName.trim() || !customer.phone.trim() || !customer.address.trim()) {
      addToast('Please complete your name, phone, and delivery address.', 'error');
      return;
    }
    try {
      window.open(getWhatsAppUrl(orderSummaryText), '_blank', 'noopener,noreferrer');
      addToast('Opening WhatsApp with your complete order!');
    } catch (err) {
      safeCopyText(orderSummaryText);
      addToast('Order summary copied! Paste it into WhatsApp.');
    }
  };

  const handleCopySummary = async () => {
    const ok = await safeCopyText(orderSummaryText);
    if (ok) {
      setCopied(true);
      addToast('Order summary copied to clipboard!');
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-5">
        <p className="vntg-serif text-3xl text-[#0F0F0F]">No items in your bag yet</p>
        <button
          type="button"
          onClick={() => navigate('shop')}
          className="px-7 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
        >
          Shop Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <SectionHeading
        eyebrow="WhatsApp Order Checkout"
        title="Complete Your Order"
        subtitle="Fill in your delivery details below, then send your pre-filled order directly to VNTG™ on WhatsApp."
      />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 bg-white border border-[#E7E1D5] rounded-3xl p-6 sm:p-8 space-y-4">
          <h3 className="vntg-serif text-2xl font-semibold text-[#0F0F0F] mb-2">Delivery Details</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A554B] block mb-1.5">Full Name *</span>
              <input
                type="text"
                required
                value={customer.fullName}
                onChange={(e) => setCustomer((prev) => ({ ...prev, fullName: e.target.value }))}
                placeholder="e.g. Daniel Okafor"
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] focus:border-[#D4AF37] text-sm focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A554B] block mb-1.5">Phone / WhatsApp *</span>
              <input
                type="tel"
                required
                value={customer.phone}
                onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="e.g. 0803 123 4567"
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] focus:border-[#D4AF37] text-sm focus:outline-none"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A554B] block mb-1.5">State / City *</span>
            <input
              type="text"
              required
              value={customer.city}
              onChange={(e) => setCustomer((prev) => ({ ...prev, city: e.target.value }))}
              placeholder="e.g. Lagos, Lekki / Abuja, Wuse II / Port Harcourt"
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] focus:border-[#D4AF37] text-sm focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A554B] block mb-1.5">Delivery Address *</span>
            <input
              type="text"
              required
              value={customer.address}
              onChange={(e) => setCustomer((prev) => ({ ...prev, address: e.target.value }))}
              placeholder="House number, street name, landmark"
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] focus:border-[#D4AF37] text-sm focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A554B] block mb-1.5">Order Notes (Optional)</span>
            <textarea
              rows={3}
              value={customer.notes}
              onChange={(e) => setCustomer((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Preferred delivery window or sizing question..."
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] focus:border-[#D4AF37] text-sm focus:outline-none resize-none"
            />
          </label>

          <div className="pt-2 space-y-3">
            <button
              type="submit"
              className="w-full py-4 rounded-xl vntg-btn-gold text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
            >
              <MessageCircle className="w-4 h-4" /> Complete Order on WhatsApp
            </button>
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="py-3 rounded-xl border border-[#D4AF37] text-[#0F0F0F] hover:bg-[#D4AF37]/10 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-4 h-4 text-green-700" /> : <Copy className="w-4 h-4 text-[#9A7B2C]" />}
                {copied ? 'Copied!' : 'Copy Order Summary'}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  navigate('home');
                  addToast('Bag cleared.');
                }}
                className="py-3 rounded-xl border border-[#DCD5C7] text-[#6A6459] hover:text-red-600 text-xs font-bold uppercase tracking-wider"
              >
                Clear Bag
              </button>
            </div>
          </div>

          <div className="flex items-start gap-2.5 pt-2 text-xs text-[#6A6459]">
            <ShieldCheck className="w-4 h-4 text-[#9A7B2C] shrink-0 mt-0.5" />
            <p>
              Orders are confirmed directly on WhatsApp ({WHATSAPP_DISPLAY}). Delivery fee will be quoted based on your exact city/address.
            </p>
          </div>
        </form>

        <div className="lg:col-span-5 bg-white border border-[#E7E1D5] rounded-3xl p-6 space-y-5 sticky top-24">
          <h3 className="vntg-serif text-xl font-semibold text-[#0F0F0F]">Order Summary</h3>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.key} className="flex justify-between gap-3 text-xs pb-3 border-b border-[#F2ECE1]">
                <div>
                  <p className="font-semibold text-[#0F0F0F]">{item.name}</p>
                  <p className="text-[#6A6459]">
                    {item.size} · {item.color} · Qty {item.qty}
                  </p>
                </div>
                <p className="font-bold text-[#0F0F0F] whitespace-nowrap">
                  {formatPrice(item.priceNgn * item.qty, currency)}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#5A554B]">Total</span>
              <span className="font-bold text-lg text-[#0F0F0F]">{totalFormatted}</span>
            </div>
            <p className="text-[11px] text-[#7A7367]">
              Delivery fee confirmed personally by our WhatsApp team.
            </p>
          </div>

          <div className="bg-[#0A0A0A] rounded-2xl p-4 text-[11px] text-[#CFC9BC] whitespace-pre-wrap font-mono max-h-52 overflow-y-auto vntg-scroll border border-[#D4AF37]/30">
            {orderSummaryText}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   12. SIZE GUIDE MODAL & TOASTS
============================================================================ */
const SizeGuideModal = ({ open, category, onClose }) => {
  if (!open) return null;
  const rows =
    category === 'baggy-jeans'
      ? [
          ['30', '30"', '40"', '42"'],
          ['32', '32"', '42"', '43"'],
          ['34', '34"', '44"', '43.5"'],
          ['36', '36"', '46"', '44"'],
          ['38', '38"', '48"', '44.5"'],
        ]
      : category === 'footwear'
      ? [
          ['40', '25.5 cm', 'UK 6.5', 'US 7.5'],
          ['41', '26.0 cm', 'UK 7', 'US 8'],
          ['42', '27.0 cm', 'UK 8', 'US 9'],
          ['43', '27.5 cm', 'UK 9', 'US 10'],
          ['44', '28.5 cm', 'UK 10', 'US 11'],
          ['45', '29.0 cm', 'UK 11', 'US 12'],
        ]
      : category === 'wristwatches'
      ? [
          ['40mm', 'Classic Dress', '6.0" – 7.0"', 'Balanced slim profile'],
          ['42mm', 'Signature Versatile', '6.5" – 7.8"', 'Ideal everyday wrist presence'],
          ['44mm', 'Bold Statement', '7.2" – 8.5"', 'Strong luxury silhouette'],
        ]
      : [
          ['S', '36–38"', '27.5"', 'Relaxed'],
          ['M', '38–40"', '28.5"', 'Relaxed'],
          ['L', '40–42"', '29.5"', 'Boxy'],
          ['XL', '42–44"', '30.5"', 'Boxy'],
          ['XXL', '44–46"', '31.5"', 'Generous'],
        ];

  const headers =
    category === 'baggy-jeans'
      ? ['Size', 'Waist', 'Hip', 'Outseam']
      : category === 'footwear'
      ? ['EU', 'Foot Length', 'UK', 'US']
      : category === 'wristwatches'
      ? ['Case', 'Style', 'Wrist Range', 'Fit Note']
      : ['Size', 'Chest', 'Length', 'Fit'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl border border-[#D4AF37]/50 p-6 shadow-2xl vntg-fade-up">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9A7B2C]">Fit Reference</p>
            <h3 className="vntg-serif text-2xl font-semibold text-[#0F0F0F]">
              {COLLECTION_MAP[category]?.name || 'VNTG™'} Size Guide
            </h3>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 text-[#6A6459] hover:text-[#0F0F0F]">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#0A0A0A] text-[#F0CF6E]">
                {headers.map((h) => (
                  <th key={h} className="px-3 py-2.5 font-bold uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE6DA]">
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-[#FAF8F4]">
                  {r.map((cell, j) => (
                    <td key={j} className={`px-3 py-2.5 ${j === 0 ? 'font-bold text-[#0F0F0F]' : 'text-[#5A554B]'}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-[#7A7367] mt-4">
          Need sizing advice? Message us directly on WhatsApp ({WHATSAPP_DISPLAY}) before ordering.
        </p>
      </div>
    </div>
  );
};

const ToastStack = () => {
  const { toasts } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-20 right-4 z-[70] flex flex-col gap-2 max-w-xs w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-3 rounded-xl text-xs font-semibold shadow-2xl border vntg-fade-up ${
            t.tone === 'error'
              ? 'bg-red-950 border-red-400 text-red-100'
              : t.tone === 'muted'
              ? 'bg-[#181818] border-white/20 text-[#E5E0D5]'
              : 'bg-[#0A0A0A] border-[#D4AF37] text-[#FCF6BA]'
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
};

/* ============================================================================
   13. MAIN SHELL & APP ROOT
============================================================================ */
const StoreShell = () => {
  const { requestStudioOpen } = useMedia();
  const [route, setRoute] = useState('home');
  const [routeParams, setRouteParams] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sizeGuideState, setSizeGuideState] = useState({ open: false, category: 't-shirts' });

  // Secret Backdoor Entry: #admin (or #backdoor / #cms / #owner / ?admin=1) + Ctrl/Cmd+Shift+A
  useEffect(() => {
    const checkHashOrQuery = () => {
      try {
        const hash = (window.location.hash || '').toLowerCase();
        const search = new URLSearchParams(window.location.search || '');
        if (
          ['#admin', '#backdoor', '#cms', '#owner'].includes(hash) ||
          search.get('admin') === '1'
        ) {
          requestStudioOpen('products');
        }
      } catch (e) {
        // Ignore restricted URL access
      }
    };
    const handleKeyShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && String(e.key).toLowerCase() === 'a') {
        e.preventDefault();
        requestStudioOpen('products');
      }
    };
    checkHashOrQuery();
    window.addEventListener('hashchange', checkHashOrQuery);
    window.addEventListener('keydown', handleKeyShortcut);
    return () => {
      window.removeEventListener('hashchange', checkHashOrQuery);
      window.removeEventListener('keydown', handleKeyShortcut);
    };
  }, [requestStudioOpen]);

  const navigate = useCallback((nextRoute, params = {}) => {
    setRoute(nextRoute);
    setRouteParams(params);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      // Ignore scroll error
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#0F0F0F] vntg-sans">
      <EditModeTopBar />
      <AnnouncementTicker />
      <Header
        route={route}
        navigate={navigate}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main className="flex-1">
        {route === 'home' && <HomePage navigate={navigate} onOpenCart={() => setCartOpen(true)} />}
        {route === 'shop' && (
          <ShopPage navigate={navigate} initialParams={routeParams} onOpenCart={() => setCartOpen(true)} />
        )}
        {route === 'collections' && <CollectionsPage navigate={navigate} />}
        {route === 'product' && (
          <ProductDetailPage
            slug={routeParams.slug}
            navigate={navigate}
            onOpenCart={() => setCartOpen(true)}
            onOpenSizeGuide={(cat) => setSizeGuideState({ open: true, category: cat })}
          />
        )}
        {route === 'about' && <AboutPage navigate={navigate} />}
        {route === 'contact' && <ContactPage />}
        {route === 'cart' && <CartPage navigate={navigate} />}
        {route === 'checkout' && <CheckoutPage navigate={navigate} />}
      </main>

      <Footer navigate={navigate} />

      {/* Public Floating WhatsApp Concierge Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="fixed bottom-5 right-5 z-30 h-13 px-4 py-3 rounded-full bg-[#0A0A0A] border border-[#D4AF37] text-[#FCF6BA] shadow-2xl hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Overlays */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} navigate={navigate} route={route} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} navigate={navigate} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} navigate={navigate} />
      <SizeGuideModal
        open={sizeGuideState.open}
        category={sizeGuideState.category}
        onClose={() => setSizeGuideState((prev) => ({ ...prev, open: false }))}
      />

      {/* Private Backdoor Admin CMS Overlays */}
      <OwnerAccessModal />
      <MediaStudioDrawer />
      <PhotoEditorModal />
      <ToastStack />
    </div>
  );
};

export default function App() {
  return (
    <StoreErrorBoundary>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .vntg-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .vntg-sans {
          font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        }
        .vntg-gold-gradient {
          background: linear-gradient(135deg, #BF953F 0%, #FCF6BA 35%, #D4AF37 62%, #AA771C 100%);
        }
        .vntg-gold-text {
          background: linear-gradient(135deg, #BF953F 0%, #FCF6BA 36%, #D4AF37 64%, #B38728 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .vntg-btn-gold {
          background: linear-gradient(135deg, #BF953F 0%, #FCF6BA 32%, #D4AF37 64%, #AA771C 100%);
          color: #0A0A0A;
          transition: transform 0.2s ease, box-shadow 0.25s ease, filter 0.2s ease;
        }
        .vntg-btn-gold:hover {
          filter: brightness(1.06);
          box-shadow: 0 10px 26px rgba(212, 175, 55, 0.34);
        }
        .vntg-btn-gold:active {
          transform: scale(0.98);
        }
        @keyframes vntgMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .vntg-marquee {
          width: max-content;
          animation: vntgMarquee 28s linear infinite;
        }
        @keyframes vntgKenBurns {
          0% { transform: scale(1.0); }
          50% { transform: scale(1.06); }
          100% { transform: scale(1.0); }
        }
        .vntg-kenburns {
          animation: vntgKenBurns 22s ease-in-out infinite;
        }
        @keyframes vntgFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .vntg-fade-up {
          animation: vntgFadeUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes vntgSlideRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .vntg-slide-right {
          animation: vntgSlideRight 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes vntgSlideLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .vntg-slide-left {
          animation: vntgSlideLeft 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .vntg-no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .vntg-no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .vntg-scroll::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .vntg-scroll::-webkit-scrollbar-thumb {
          background: rgba(212, 175, 55, 0.45);
          border-radius: 999px;
        }
      `}</style>
      <StoreProvider>
        <MediaProvider>
          <StoreShell />
        </MediaProvider>
      </StoreProvider>
    </StoreErrorBoundary>
  );
}
