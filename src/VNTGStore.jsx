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
  ShoppingBag,
  X,
  Plus,
  Minus,
  Search,
  Menu,
  Trash2,
  Edit3,
  Check,
  AlertCircle,
  Upload,
  Image,
  Link2,
  Lock,
  Unlock,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Cloud,
  CloudOff,
  Database,
  Download,
  UploadCloud,
  Shield,
  Eye,
  EyeOff,
  Star,
  CheckCircle2,
  Sparkles,
  SlidersHorizontal,
  ExternalLink,
  Copy,
  Settings,
  Layers,
  Crop,
  Filter,
} from 'lucide-react';

/* ============================================================================
   1. CONFIGURATION CONSTANTS (Cleanly Separated)
============================================================================ */
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAsgFg5dXL5J1RqSycDPYQpoj5HwrEi8iY',
  authDomain: 'vntg-store.firebaseapp.com',
  projectId: 'vntg-store',
  storageBucket: 'vntg-store.firebasestorage.app',
  messagingSenderId: '505613351779',
  appId: '1:505613351779:web:cc167c5b107798bd9ef156',
  measurementId: 'G-9KPGETDPNT',
};

const DEFAULT_CLOUDINARY_CONFIG = {
  cloudName: 'c93p2hnw',
  uploadPreset: 'vntg_store_unsigned',
  folder: 'vntg-store',
};

const BRAND_NAME = 'VNTG™';
const BRAND_SUBTITLE = 'Vintage But Next Gen';
const BRAND_MOTTO = 'Elegance, Fashion & Quality';
const BRAND_TAGLINE = 'Building a legacy through fashion.';
const BRAND_LOGO_URL = './IMG-20261224-WA0032.jpg';

const WHATSAPP_DIGITS = '2349137945462';
const WHATSAPP_DISPLAY = '+234 913 794 5462';
const TIKTOK_HANDLE = '@vntgluxury';
const TIKTOK_URL = 'https://www.tiktok.com/' + TIKTOK_HANDLE + '?_r=1&_t=ZS-9CUe6Rq2UHW';
const DEFAULT_ADMIN_PIN = '2026';

const CURRENCIES = {
  NGN: { code: 'NGN', symbol: '₦', rate: 1, label: 'NGN (₦)' },
  USD: { code: 'USD', symbol: '$', rate: 1 / 1550, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rate: 1 / 1680, label: 'EUR (€)' },
};

const STORAGE_KEYS = {
  PRODUCTS: 'vntg_products_v7',
  MEDIA: 'vntg_media_v7',
  CART: 'vntg_cart_v7',
  CURRENCY: 'vntg_currency_v7',
  CLOUD_CONFIG: 'vntg_cloud_cfg_v7',
  ADMIN_PIN: 'vntg_admin_pin_v7',
};

const STOCK_STATUSES = ['In Stock', 'Low Stock', 'Sold Out', 'Hidden'];

const DEFAULT_ADJUSTMENTS = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  sepia: 0,
  focalPoint: 'center', // top | center | bottom
};

/* ============================================================================
   2. PURE HELPERS (Single Definitions — Zero Duplicates)
============================================================================ */
function formatPrice(amountNgn, currency = 'NGN') {
  const cfg = CURRENCIES[currency] || CURRENCIES.NGN;
  const converted = (Number(amountNgn) || 0) * cfg.rate;
  if (cfg.code === 'NGN') {
    return `${cfg.symbol}${Math.round(converted).toLocaleString('en-NG')}`;
  }
  return `${cfg.symbol}${converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function buildCssFilter(adjustments) {
  const a = { ...DEFAULT_ADJUSTMENTS, ...(adjustments || {}) };
  return `brightness(${a.brightness}%) contrast(${a.contrast}%) saturate(${a.saturate}%) sepia(${a.sepia}%)`;
}

function buildObjectPosition(focalPoint) {
  if (focalPoint === 'top') return '50% 15%';
  if (focalPoint === 'bottom') return '50% 85%';
  return '50% 50%';
}

function buildWhatsAppUrl(text = '') {
  const base = 'https://' + 'wa.me/' + WHATSAPP_DIGITS;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

function sanitizeFileName(name) {
  const raw = String(name || 'vntg-photo').replace(/\.[^/.]+$/, '');
  const clean = raw.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
  return `${clean || 'vntg-photo'}.jpg`;
}

function dataUrlToBlob(dataUrl) {
  try {
    const parts = String(dataUrl).split(',');
    if (parts.length < 2) return null;
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = (mimeMatch && mimeMatch[1]) || 'image/jpeg';
    const bstr = atob(parts[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  } catch (e) {
    return null;
  }
}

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

const safeCopy = async (text) => {
  try {
    if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) {
    return false;
  }
};

function makeSvgFallbackDataUrl(title = 'VNTG™') {
  const safe = String(title || 'VNTG™').replace(/[<>&'"]/g, '').slice(0, 24);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
    <rect width="800" height="1000" fill="#121212"/>
    <rect x="40" y="40" width="720" height="920" fill="none" stroke="#D4AF37" stroke-opacity="0.35" stroke-width="2"/>
    <text x="400" y="485" text-anchor="middle" fill="#D4AF37" font-family="Georgia, serif" font-size="64" letter-spacing="10">VNTG</text>
    <text x="400" y="540" text-anchor="middle" fill="#FAF8F4" font-family="Arial, sans-serif" font-size="18" letter-spacing="4">${safe.toUpperCase()}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/* ============================================================================
   3. IMAGE COMPRESSION & CLOUDINARY UNSIGNED UPLOAD
============================================================================ */
function isValidImageFile(file) {
  if (!file) return false;
  const type = String(file.type || '').toLowerCase();
  if (type.startsWith('image/')) return true;
  const extMatch = String(file.name || '').toLowerCase().match(/\.(jpg|jpeg|png|webp|heic|avif|gif)$/);
  return Boolean(extMatch);
}

async function compressImageFile(file, maxDimension = 1200, quality = 0.82) {
  if (!isValidImageFile(file)) {
    throw new Error('Please select a valid image file (JPG, PNG, WebP, HEIC, AVIF, or GIF).');
  }

  const fileName = sanitizeFileName(file.name);

  const loadImage = () =>
    new Promise((resolve, reject) => {
      let objectUrl = null;
      const img = new window.Image();
      const cleanup = () => {
        if (objectUrl) {
          try {
            URL.revokeObjectURL(objectUrl);
          } catch (e) {
            // ignore
          }
          objectUrl = null;
        }
      };

      img.onload = () => {
        cleanup();
        resolve(img);
      };

      img.onerror = () => {
        cleanup();
        // Fallback to FileReader for browsers/mobile where objectURL fails
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not read the selected image file.'));
        reader.onload = () => {
          const fallbackImg = new window.Image();
          fallbackImg.onerror = () => reject(new Error('Could not decode the selected image. Try JPG or PNG.'));
          fallbackImg.onload = () => resolve(fallbackImg);
          fallbackImg.src = String(reader.result);
        };
        reader.readAsDataURL(file);
      };

      try {
        objectUrl = URL.createObjectURL(file);
        img.src = objectUrl;
      } catch (e) {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not read the selected image file.'));
        reader.onload = () => {
          img.src = String(reader.result);
        };
        reader.readAsDataURL(file);
      }
    });

  const img = await loadImage();
  let width = img.naturalWidth || img.width || 1200;
  let height = img.naturalHeight || img.height || 1200;

  if (width > maxDimension || height > maxDimension) {
    const ratio = Math.min(maxDimension / width, maxDimension / height);
    width = Math.max(1, Math.round(width * ratio));
    height = Math.max(1, Math.round(height * ratio));
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable on this device.');
  }
  ctx.fillStyle = '#121212';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const dataUrl = canvas.toDataURL('image/jpeg', quality);

  let blob = await new Promise((resolve) => {
    try {
      if (typeof canvas.toBlob === 'function') {
        canvas.toBlob((b) => resolve(b || null), 'image/jpeg', quality);
      } else {
        resolve(null);
      }
    } catch (e) {
      resolve(null);
    }
  });

  if (!blob) {
    blob = dataUrlToBlob(dataUrl);
  }

  if (!blob) {
    throw new Error('Failed to compress image into a JPEG blob.');
  }

  return {
    blob,
    dataUrl,
    fileName,
    width,
    height,
    sizeBytes: blob.size,
  };
}

async function uploadToCloudinary(fileOrBlob, config = DEFAULT_CLOUDINARY_CONFIG) {
  const cloudName = String((config && config.cloudName) || DEFAULT_CLOUDINARY_CONFIG.cloudName).trim();
  const uploadPreset = String((config && config.uploadPreset) || DEFAULT_CLOUDINARY_CONFIG.uploadPreset).trim();
  const folder = String((config && config.folder) ?? DEFAULT_CLOUDINARY_CONFIG.folder).trim();

  if (!cloudName || !uploadPreset) {
    throw new Error('Missing Cloudinary cloudName or uploadPreset in Cloud & Backup settings.');
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const maxBytes = 8 * 1024 * 1024; // 8 MB

  const mime = String(fileOrBlob.type || 'image/jpeg').toLowerCase();
  if (!allowedTypes.includes(mime)) {
    throw new Error('Please upload a JPG, PNG, or WebP image.');
  }
  if (fileOrBlob.size > maxBytes) {
    throw new Error('Image must be 8 MB or smaller.');
  }

  const cleanName = sanitizeFileName(fileOrBlob.name || 'vntg-photo');
  const uploadFile =
    fileOrBlob instanceof File && fileOrBlob.type === mime
      ? fileOrBlob
      : new File([fileOrBlob], cleanName, { type: mime });

  const formData = new FormData();
  formData.append('file', uploadFile);
  formData.append('upload_preset', uploadPreset);
  if (folder) {
    formData.append('folder', folder);
  }

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`;
  const res = await fetch(endpoint, {
    method: 'POST',
    body: formData,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.secure_url) {
    const apiErr = (data && data.error && data.error.message) || '';
    throw new Error(
      apiErr
        ? `Cloudinary rejected upload: ${apiErr}`
        : `Cloudinary upload failed (HTTP ${res.status}). Confirm cloud name "${cloudName}" and that preset "${uploadPreset}" exists with Signing Mode set to Unsigned.`
    );
  }

  return {
    url: data.secure_url,
    publicId: data.public_id || '',
    width: data.width || 0,
    height: data.height || 0,
  };
}

/* ============================================================================
   4. FIREBASE FIRESTORE REST HELPER (Single Definition)
============================================================================ */
const firestoreRest = {
  buildUrl(config) {
    const projectId = encodeURIComponent(String((config && config.projectId) || '').trim());
    const apiKey = String((config && config.apiKey) || '').trim();
    const keyQuery = apiKey ? `?key=${encodeURIComponent(apiKey)}` : '';
    return `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/vntg_store/catalog${keyQuery}`;
  },

  async loadCatalog(config) {
    if (!config || !String(config.projectId || '').trim()) return null;
    const res = await fetch(this.buildUrl(config));
    if (res.status === 404) return null;
    if (!res.ok) {
      let detail = '';
      try {
        const j = await res.json();
        detail = (j && j.error && j.error.message) || '';
      } catch (e) {
        // ignore
      }
      if (res.status === 401 || res.status === 403) {
        throw new Error(
          `Firestore permission denied (HTTP ${res.status}). Check your Firestore Security Rules.${detail ? ` (${detail})` : ''}`
        );
      }
      throw new Error(`Firestore load failed (HTTP ${res.status})${detail ? `: ${detail}` : ''}`);
    }
    const json = await res.json();
    const raw = json && json.fields && json.fields.payload && json.fields.payload.stringValue;
    return raw ? JSON.parse(raw) : null;
  },

  async saveCatalog(config, payloadObj) {
    if (!config || !String(config.projectId || '').trim()) {
      throw new Error('Missing Firebase Project ID.');
    }
    const serialized = JSON.stringify(payloadObj);
    if (serialized.length > 900 * 1024) {
      throw new Error(
        'Catalog payload exceeds 900 KB safety guard. Upload photos to Cloudinary instead of storing raw local base64 images.'
      );
    }
    const body = {
      fields: {
        payload: { stringValue: serialized },
        updatedAt: { stringValue: new Date().toISOString() },
      },
    };
    const res = await fetch(this.buildUrl(config), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      let detail = '';
      try {
        const j = await res.json();
        detail = (j && j.error && j.error.message) || '';
      } catch (e) {
        // ignore
      }
      if (res.status === 401 || res.status === 403) {
        throw new Error(
          `Firestore write denied (HTTP ${res.status}). Check your Firestore Security Rules.${detail ? ` (${detail})` : ''}`
        );
      }
      if (res.status === 404) {
        throw new Error(
          `Firestore database not found (HTTP 404). Create the (default) Firestore database in Firebase Console.${detail ? ` (${detail})` : ''}`
        );
      }
      throw new Error(`Firestore save failed (HTTP ${res.status})${detail ? `: ${detail}` : ''}`);
    }
    return true;
  },
};

/* ============================================================================
   5. DEFAULT CATALOG (6 COLLECTIONS, 18 MENSWEAR PRODUCTS)
============================================================================ */
const PHOTOS = {
  hero: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1600&q=85',
  about: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85',
  lookbook: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1400&q=85',
  denim1: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=85',
  denim2: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=1000&q=85',
  denim3: 'https://images.unsplash.com/photo-1518555743503-6ae9ce0395b2?auto=format&fit=crop&w=1000&q=85',
  polo1: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=1000&q=85',
  polo2: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85',
  polo3: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=1000&q=85',
  tee1: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=85',
  tee2: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85',
  tee3: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=85',
  watch1: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1000&q=85',
  watch2: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85',
  watch3: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1000&q=85',
  shoe1: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85',
  shoe2: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=1000&q=85',
  shoe3: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1000&q=85',
  jacket1: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85',
  jacket2: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85',
  jacket3: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1000&q=85',
};

const COLLECTIONS = [
  { id: 'baggy-jeans', name: 'Baggy Jeans', tagline: 'Heavyweight vintage-washed denim engineered with architectural drape.' },
  { id: 'outerwear-polos', name: 'Outerwear Polos', tagline: 'Structured knit and suede-trim polos crafted to layer or stand alone.' },
  { id: 't-shirts', name: 'T-Shirts', tagline: 'Boxy heavyweight combed cotton tees with refined drape.' },
  { id: 'wristwatches', name: 'Wristwatches', tagline: 'Brushed gold, skeleton mechanical, and matte obsidian timepieces.' },
  { id: 'footwear', name: 'Footwear', tagline: 'Retro leather low-tops, Chelsea boots, and sculpted penny loafers.' },
  { id: 'jackets', name: 'Jackets', tagline: 'Distressed leather bombers, gold-zip varsity, and cropped wool cuts.' },
];

const COLLECTION_MAP = COLLECTIONS.reduce((acc, c) => {
  acc[c.id] = c;
  return acc;
}, {});

const DEFAULT_MEDIA = {
  heroBanner: PHOTOS.hero,
  aboutBanner: PHOTOS.about,
  lookbookBanner: PHOTOS.lookbook,
  logoUrl: BRAND_LOGO_URL,
  collectionCovers: {
    'baggy-jeans': PHOTOS.denim1,
    'outerwear-polos': PHOTOS.polo1,
    't-shirts': PHOTOS.tee1,
    wristwatches: PHOTOS.watch1,
    footwear: PHOTOS.shoe1,
    jackets: PHOTOS.jacket1,
  },
};

const DEFAULT_PRODUCTS = [
  // Baggy Jeans
  { id: 'bj-1', name: 'Obsidian Raw Baggy Jeans', collection: 'baggy-jeans', priceNGN: 65000, status: 'In Stock', badge: 'Best Seller', featured: true, sizes: ['30', '32', '34', '36', '38'], fabric: '14.5oz Raw Selvedge Cotton', description: 'Crisp obsidian denim with antique-gold hardware and an effortless wide stack.', images: [PHOTOS.denim1, PHOTOS.denim2, PHOTOS.denim3] },
  { id: 'bj-2', name: 'Vintage Washed Wide-Leg Denim', collection: 'baggy-jeans', priceNGN: 72000, status: 'In Stock', badge: 'New Drop', featured: false, sizes: ['30', '32', '34', '36', '38'], fabric: '13.8oz Stone-Washed Twill', description: 'Hand-finished enzyme wash delivering authentic archival fades.', images: [PHOTOS.denim2, PHOTOS.denim3, PHOTOS.denim1] },
  { id: 'bj-3', name: 'Heritage Indigo Loose-Fit Jeans', collection: 'baggy-jeans', priceNGN: 58000, status: 'Low Stock', badge: 'Essential', featured: false, sizes: ['30', '32', '34', '36', '38'], fabric: '14oz Rigid Cotton Denim', description: 'Everyday luxury denim rooted in 90s silhouettes and refined for today.', images: [PHOTOS.denim3, PHOTOS.denim1, PHOTOS.denim2] },
  // Outerwear Polos
  { id: 'op-1', name: 'Heavy Knit Zip Outerwear Polo', collection: 'outerwear-polos', priceNGN: 58000, status: 'In Stock', badge: 'Signature', featured: true, sizes: ['S', 'M', 'L', 'XL', 'XXL'], fabric: '420gsm Interlock Knit', description: 'Refined hybrid between a luxury knit polo and overshirt with brushed-gold half-zip.', images: [PHOTOS.polo1, PHOTOS.polo2, PHOTOS.about] },
  { id: 'op-2', name: 'Suede-Trim Quarter-Zip Polo', collection: 'outerwear-polos', priceNGN: 66000, status: 'Low Stock', badge: 'Limited', featured: false, sizes: ['S', 'M', 'L', 'XL', 'XXL'], fabric: 'Heavy Piqué Cotton · Suede Trim', description: 'Elevated evening polo detailed with tonal suede placket accents.', images: [PHOTOS.polo2, PHOTOS.polo3, PHOTOS.polo1] },
  { id: 'op-3', name: 'Textured Cream Long-Sleeve Polo', collection: 'outerwear-polos', priceNGN: 49000, status: 'In Stock', badge: 'Editorial', featured: false, sizes: ['S', 'M', 'L', 'XL', 'XXL'], fabric: '360gsm Waffle-Stitch Cotton', description: 'Breathable tactile knit built for effortless monochrome dressing.', images: [PHOTOS.polo3, PHOTOS.polo1, PHOTOS.polo2] },
  // T-Shirts
  { id: 'ts-1', name: 'Boxy Heavyweight Obsidian Tee', collection: 't-shirts', priceNGN: 32000, status: 'In Stock', badge: 'Best Seller', featured: true, sizes: ['S', 'M', 'L', 'XL', 'XXL'], fabric: '310gsm Combed Organic Cotton', description: 'Dense organic jersey holding its architectural shoulder line wash after wash.', images: [PHOTOS.tee1, PHOTOS.tee2, PHOTOS.hero] },
  { id: 'ts-2', name: 'Vintage Acid-Wash Graphic Tee', collection: 't-shirts', priceNGN: 38000, status: 'In Stock', badge: 'New Drop', featured: false, sizes: ['S', 'M', 'L', 'XL', 'XXL'], fabric: '290gsm Pigment-Dyed Cotton', description: 'Softly faded charcoal jersey treated for a lived-in archival drape.', images: [PHOTOS.tee3, PHOTOS.tee1, PHOTOS.lookbook] },
  { id: 'ts-3', name: 'Gold-Emblem Minimalist Tee', collection: 't-shirts', priceNGN: 29500, status: 'In Stock', badge: 'Essential', featured: false, sizes: ['S', 'M', 'L', 'XL', 'XXL'], fabric: '280gsm Mercerized Cotton', description: 'Quiet confidence finished with a subtle metallic-gold VNTG™ chest emblem.', images: [PHOTOS.tee2, PHOTOS.tee3, PHOTOS.tee1] },
  // Wristwatches
  { id: 'ww-1', name: 'Sovereign Gold Skeleton Watch', collection: 'wristwatches', priceNGN: 165000, status: 'In Stock', badge: 'Luxury Icon', featured: true, sizes: ['40mm', '42mm', '44mm'], fabric: '316L PVD Gold Steel · Sapphire Glass', description: 'Exposed mechanical skeleton dial framed in brushed 18k-gold-tone bezel.', images: [PHOTOS.watch1, PHOTOS.watch2, PHOTOS.watch3] },
  { id: 'ww-2', name: 'Brushed Gold Chronograph', collection: 'wristwatches', priceNGN: 138000, status: 'Low Stock', badge: 'Limited', featured: false, sizes: ['40mm', '42mm', '44mm'], fabric: 'Brushed Steel · Leather Strap', description: 'Classic triple-subdial silhouette with luminous gold baton indices.', images: [PHOTOS.watch2, PHOTOS.watch3, PHOTOS.watch1] },
  { id: 'ww-3', name: 'Matte Noir Minimalist Watch', collection: 'wristwatches', priceNGN: 78000, status: 'In Stock', badge: 'Everyday Luxe', featured: false, sizes: ['40mm', '42mm', '44mm'], fabric: 'Matte Alloy · Mineral Crystal', description: 'Stealthy matte dial accented with crisp metallic gold hands.', images: [PHOTOS.watch3, PHOTOS.watch1, PHOTOS.watch2] },
  // Footwear
  { id: 'fw-1', name: 'Retro Leather Low-Top Sneakers', collection: 'footwear', priceNGN: 92000, status: 'In Stock', badge: 'Best Seller', featured: true, sizes: ['40', '41', '42', '43', '44', '45'], fabric: 'Full-Grain Calfskin', description: 'Clean heritage court proportions upgraded with supple leather lining.', images: [PHOTOS.shoe1, PHOTOS.shoe2, PHOTOS.shoe3] },
  { id: 'fw-2', name: 'Espresso Suede Chelsea Boots', collection: 'footwear', priceNGN: 118000, status: 'In Stock', badge: 'Signature', featured: false, sizes: ['40', '41', '42', '43', '44', '45'], fabric: 'Water-Resistant Suede · Stacked Sole', description: 'Sculpted silhouette designed to pair cleanly beneath baggy denim.', images: [PHOTOS.shoe2, PHOTOS.shoe3, PHOTOS.shoe1] },
  { id: 'fw-3', name: 'Classic Noir Penny Loafers', collection: 'footwear', priceNGN: 86000, status: 'Sold Out', badge: 'Heritage', featured: false, sizes: ['40', '41', '42', '43', '44', '45'], fabric: 'Polished Box Leather', description: 'Timeless hand-finished dress loafers bridging vintage and next-gen.', images: [PHOTOS.shoe3, PHOTOS.shoe1, PHOTOS.shoe2] },
  // Jackets
  { id: 'jk-1', name: 'Vintage Distressed Leather Bomber', collection: 'jackets', priceNGN: 142000, status: 'In Stock', badge: 'Flagship Drop', featured: true, sizes: ['S', 'M', 'L', 'XL', 'XXL'], fabric: 'Full-Grain Pebbled Leather', description: 'Our centerpiece jacket in softly pebbled leather with antique-gold zippers.', images: [PHOTOS.jacket1, PHOTOS.jacket2, PHOTOS.lookbook] },
  { id: 'jk-2', name: 'Obsidian Gold-Zip Varsity Jacket', collection: 'jackets', priceNGN: 112000, status: 'Low Stock', badge: 'Limited', featured: false, sizes: ['S', 'M', 'L', 'XL', 'XXL'], fabric: 'Heavy Cotton-Wool Twill', description: 'Next-gen collegiate tailoring reimagined in monochrome obsidian.', images: [PHOTOS.jacket2, PHOTOS.jacket3, PHOTOS.hero] },
  { id: 'jk-3', name: 'Structured Wool Cropped Jacket', collection: 'jackets', priceNGN: 98000, status: 'In Stock', badge: 'Editorial', featured: false, sizes: ['S', 'M', 'L', 'XL', 'XXL'], fabric: '540gsm Wool-Blend Melton', description: 'Minimalist boxy jacket with concealed placket and clean collar.', images: [PHOTOS.jacket3, PHOTOS.about, PHOTOS.jacket1] },
];

/* ============================================================================
   6. ERROR BOUNDARY
============================================================================ */
class StoreErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: (error && error.message) || 'Unexpected rendering error.' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0A0A] text-[#FAF8F4] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#121212] border border-[#D4AF37]/40 rounded-2xl p-8 text-center space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">{BRAND_NAME} Recovery</p>
            <h1 className="text-2xl font-serif font-semibold">Something interrupted rendering</h1>
            <p className="text-sm text-[#CFC9BC]">{this.state.message}</p>
            <button
              type="button"
              onClick={() => {
                safeStorage.remove(STORAGE_KEYS.PRODUCTS);
                safeStorage.remove(STORAGE_KEYS.MEDIA);
                window.location.reload();
              }}
              className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0A0A] bg-[#D4AF37] hover:bg-[#F0CF6E]"
            >
              Reset Local Cache &amp; Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ============================================================================
   7. CATALOG PROVIDER (All State & Cloud Handlers Repaired)
============================================================================ */
const CatalogContext = createContext(null);
const useCatalog = () => useContext(CatalogContext);

const CatalogProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.PRODUCTS, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : DEFAULT_PRODUCTS;
  });

  const [media, setMedia] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.MEDIA, null);
    if (saved && typeof saved === 'object') {
      return {
        ...DEFAULT_MEDIA,
        ...saved,
        collectionCovers: { ...DEFAULT_MEDIA.collectionCovers, ...(saved.collectionCovers || {}) },
      };
    }
    return DEFAULT_MEDIA;
  });

  const [currency, setCurrency] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.CURRENCY, 'NGN');
    return CURRENCIES[saved] ? saved : 'NGN';
  });

  const [cart, setCart] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.CART, []);
    return Array.isArray(saved) ? saved : [];
  });

  const [cloudConfig, setCloudConfig] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.CLOUD_CONFIG, null);
    return {
      ...DEFAULT_FIREBASE_CONFIG,
      ...DEFAULT_CLOUDINARY_CONFIG,
      ...(saved && typeof saved === 'object' ? saved : {}),
    };
  });

  const [adminPin, setAdminPinState] = useState(() =>
    String(safeStorage.get(STORAGE_KEYS.ADMIN_PIN, DEFAULT_ADMIN_PIN) || DEFAULT_ADMIN_PIN)
  );

  const [cloudStatus, setCloudStatus] = useState('local'); // connected | local | syncing | error
  const [cloudMessage, setCloudMessage] = useState('');
  const [lastSyncedAt, setLastSyncedAt] = useState(null);
  const [toasts, setToasts] = useState([]);

  const productsRef = useRef(products);
  const mediaRef = useRef(media);
  const cloudConfigRef = useRef(cloudConfig);

  useEffect(() => {
    productsRef.current = products;
    safeStorage.set(STORAGE_KEYS.PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    mediaRef.current = media;
    safeStorage.set(STORAGE_KEYS.MEDIA, media);
  }, [media]);

  useEffect(() => {
    safeStorage.set(STORAGE_KEYS.CURRENCY, currency);
  }, [currency]);

  useEffect(() => {
    safeStorage.set(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    cloudConfigRef.current = cloudConfig;
    safeStorage.set(STORAGE_KEYS.CLOUD_CONFIG, cloudConfig);
  }, [cloudConfig]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const syncFromCloud = useCallback(async (cfgOverride = null) => {
    const cfg = cfgOverride || cloudConfigRef.current;
    if (!cfg || !String(cfg.projectId || '').trim()) {
      setCloudStatus('local');
      setCloudMessage('Local preview mode (no Firebase Project ID configured).');
      return { ok: false, message: 'No Firebase Project ID configured.' };
    }
    setCloudStatus('syncing');
    setCloudMessage('Syncing catalog from Firestore...');
    try {
      const remote = await firestoreRest.loadCatalog(cfg);
      if (remote && typeof remote === 'object') {
        if (Array.isArray(remote.products) && remote.products.length > 0) {
          setProducts(remote.products);
        }
        if (remote.media && typeof remote.media === 'object') {
          setMedia({
            ...DEFAULT_MEDIA,
            ...remote.media,
            collectionCovers: {
              ...DEFAULT_MEDIA.collectionCovers,
              ...(remote.media.collectionCovers || {}),
            },
          });
        }
        setCloudStatus('connected');
        setCloudMessage('Connected — Live Cloud catalog loaded.');
        setLastSyncedAt(new Date().toISOString());
        return { ok: true, message: 'Connected — pulled live catalog from Firestore.' };
      }
      setCloudStatus('connected');
      setCloudMessage('Connected — Firestore document empty (ready to publish).');
      setLastSyncedAt(new Date().toISOString());
      return { ok: true, message: 'Connected to Firestore (no remote catalog saved yet).' };
    } catch (err) {
      setCloudStatus('error');
      setCloudMessage(err.message || 'Firestore sync failed.');
      return { ok: false, message: err.message || 'Firestore sync failed.' };
    }
  }, []);

  const syncToCloud = useCallback(async (overrideProducts = null, overrideMedia = null, cfgOverride = null) => {
    const cfg = cfgOverride || cloudConfigRef.current;
    const payload = {
      products: overrideProducts || productsRef.current,
      media: overrideMedia || mediaRef.current,
    };
    if (!cfg || !String(cfg.projectId || '').trim()) {
      setCloudStatus('local');
      return { ok: true, localOnly: true };
    }
    setCloudStatus('syncing');
    try {
      await firestoreRest.saveCatalog(cfg, payload);
      setCloudStatus('connected');
      setCloudMessage('Connected — Live Cloud');
      setLastSyncedAt(new Date().toISOString());
      return { ok: true };
    } catch (err) {
      setCloudStatus('error');
      setCloudMessage(err.message || 'Firestore save failed.');
      return { ok: false, error: err.message || 'Firestore save failed.' };
    }
  }, []);

  // Automatic cloud pull on initial app load
  useEffect(() => {
    syncFromCloud();
  }, [syncFromCloud]);

  const saveCloudConfig = useCallback(
    async (next) => {
      const merged = {
        ...DEFAULT_FIREBASE_CONFIG,
        ...DEFAULT_CLOUDINARY_CONFIG,
        ...cloudConfigRef.current,
        ...(next || {}),
      };
      setCloudConfig(merged);
      cloudConfigRef.current = merged;
      safeStorage.set(STORAGE_KEYS.CLOUD_CONFIG, merged);
      addToast('Cloud configuration saved.', 'info');
      return merged;
    },
    [addToast]
  );

  const uploadImage = useCallback(async (file) => {
    const compressed = await compressImageFile(file, 1200, 0.82);
    const uploaded = await uploadToCloudinary(compressed.blob, cloudConfigRef.current);
    return {
      url: uploaded.url,
      source: 'cloud',
      publicId: uploaded.publicId,
      dataUrl: compressed.dataUrl,
    };
  }, []);

  const addToCart = useCallback(
    (product, size, qty = 1) => {
      if (!product || product.status === 'Sold Out' || product.status === 'Hidden') {
        addToast('This item is currently unavailable.', 'error');
        return;
      }
      const chosenSize = size || (product.sizes && product.sizes[0]) || 'OS';
      const key = `${product.id}__${chosenSize}`;
      setCart((prev) => {
        const exists = prev.find((i) => i.key === key);
        if (exists) {
          return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            collection: product.collection,
            priceNGN: product.priceNGN,
            size: chosenSize,
            qty,
            image: (product.images && product.images[0]) || '',
          },
        ];
      });
      addToast(`Added ${product.name} (${chosenSize}) to bag.`);
    },
    [addToast]
  );

  const updateCartQty = useCallback((key, delta) => {
    setCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const upsertProduct = useCallback(
    async (productData) => {
      let nextProducts = [];
      let existed = false;
      setProducts((prev) => {
        existed = prev.some((p) => p.id === productData.id);
        nextProducts = existed
          ? prev.map((p) => (p.id === productData.id ? { ...p, ...productData } : p))
          : [productData, ...prev];
        return nextProducts;
      });
      const res = await syncToCloud(nextProducts, mediaRef.current);
      if (res.ok) {
        addToast(existed ? 'Product updated & synced!' : 'Product added & synced!');
      } else {
        addToast(res.error || 'Saved locally, cloud sync failed.', 'error');
      }
      return res;
    },
    [syncToCloud, addToast]
  );

  const deleteProduct = useCallback(
    async (productId) => {
      let nextProducts = [];
      setProducts((prev) => {
        nextProducts = prev.filter((p) => p.id !== productId);
        return nextProducts;
      });
      const res = await syncToCloud(nextProducts, mediaRef.current);
      if (res.ok) addToast('Product deleted.', 'info');
      else addToast(res.error || 'Deleted locally, cloud sync failed.', 'error');
      return res;
    },
    [syncToCloud, addToast]
  );

  const updateProductField = useCallback(
    async (productId, field, value) => {
      let nextProducts = [];
      setProducts((prev) => {
        nextProducts = prev.map((p) => (p.id === productId ? { ...p, [field]: value } : p));
        return nextProducts;
      });
      const res = await syncToCloud(nextProducts, mediaRef.current);
      if (res.ok) addToast('Product updated!');
      else addToast(res.error || 'Updated locally, sync failed.', 'error');
      return res;
    },
    [syncToCloud, addToast]
  );

  const addProductPhoto = useCallback(
    async (productId, imageUrl, setAsCover = false) => {
      if (!imageUrl) return { ok: false };
      let nextProducts = [];
      setProducts((prev) => {
        nextProducts = prev.map((p) => {
          if (p.id !== productId) return p;
          const existing = Array.isArray(p.images) ? p.images : [];
          const nextImages = setAsCover ? [imageUrl, ...existing] : [...existing, imageUrl];
          return { ...p, images: nextImages };
        });
        return nextProducts;
      });
      const res = await syncToCloud(nextProducts, mediaRef.current);
      if (res.ok) addToast('Photo added to product!');
      else addToast(res.error || 'Photo saved locally, sync failed.', 'error');
      return res;
    },
    [syncToCloud, addToast]
  );

  const removeProductPhoto = useCallback(
    async (productId, photoIndex) => {
      let nextProducts = [];
      setProducts((prev) => {
        nextProducts = prev.map((p) => {
          if (p.id !== productId) return p;
          const existing = Array.isArray(p.images) ? p.images : [];
          return { ...p, images: existing.filter((_, idx) => idx !== photoIndex) };
        });
        return nextProducts;
      });
      const res = await syncToCloud(nextProducts, mediaRef.current);
      if (res.ok) addToast('Photo removed.', 'info');
      else addToast(res.error || 'Removed locally, sync failed.', 'error');
      return res;
    },
    [syncToCloud, addToast]
  );

  const reorderProductPhoto = useCallback(
    async (productId, fromIndex, toIndex) => {
      let nextProducts = [];
      setProducts((prev) => {
        nextProducts = prev.map((p) => {
          if (p.id !== productId) return p;
          const arr = Array.isArray(p.images) ? [...p.images] : [];
          if (fromIndex < 0 || fromIndex >= arr.length || toIndex < 0 || toIndex >= arr.length) {
            return p;
          }
          const [item] = arr.splice(fromIndex, 1);
          arr.splice(toIndex, 0, item);
          return { ...p, images: arr };
        });
        return nextProducts;
      });
      const res = await syncToCloud(nextProducts, mediaRef.current);
      if (res.ok) addToast('Gallery order updated!');
      return res;
    },
    [syncToCloud, addToast]
  );

  const saveBanner = useCallback(
    async (slotKey, imageUrl) => {
      let nextMedia = null;
      setMedia((prev) => {
        if (slotKey.startsWith('collectionCovers.')) {
          const colId = slotKey.replace('collectionCovers.', '');
          nextMedia = {
            ...prev,
            collectionCovers: { ...(prev.collectionCovers || {}), [colId]: imageUrl },
          };
        } else {
          nextMedia = { ...prev, [slotKey]: imageUrl };
        }
        return nextMedia;
      });
      const res = await syncToCloud(productsRef.current, nextMedia);
      if (res.ok) addToast('Banner saved & synced!');
      else addToast(res.error || 'Banner saved locally, sync failed.', 'error');
      return res;
    },
    [syncToCloud, addToast]
  );

  const setAdminPin = useCallback(
    (newPin) => {
      const clean = String(newPin || '').trim();
      if (clean.length < 4) {
        addToast('PIN must be at least 4 characters.', 'error');
        return false;
      }
      setAdminPinState(clean);
      safeStorage.set(STORAGE_KEYS.ADMIN_PIN, clean);
      addToast('Admin PIN updated!');
      return true;
    },
    [addToast]
  );

  const resetToDefaults = useCallback(async () => {
    setProducts(DEFAULT_PRODUCTS);
    setMedia(DEFAULT_MEDIA);
    const res = await syncToCloud(DEFAULT_PRODUCTS, DEFAULT_MEDIA);
    addToast(res.ok ? 'Catalog reset to defaults!' : 'Reset locally (cloud sync failed).', res.ok ? 'info' : 'error');
  }, [syncToCloud, addToast]);

  const exportBackupJson = useCallback(() => {
    const payload = JSON.stringify(
      { brand: BRAND_NAME, exportedAt: new Date().toISOString(), products: productsRef.current, media: mediaRef.current },
      null,
      2
    );
    try {
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `vntg-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addToast('Backup JSON downloaded!');
    } catch (e) {
      safeCopy(payload);
      addToast('Backup JSON copied to clipboard.', 'info');
    }
  }, [addToast]);

  const importBackupJson = useCallback(
    async (jsonString) => {
      try {
        const parsed = JSON.parse(jsonString);
        if (!parsed || !Array.isArray(parsed.products)) {
          throw new Error('Invalid backup JSON: missing products array.');
        }
        const nextMedia = parsed.media
          ? {
              ...DEFAULT_MEDIA,
              ...parsed.media,
              collectionCovers: {
                ...DEFAULT_MEDIA.collectionCovers,
                ...(parsed.media.collectionCovers || {}),
              },
            }
          : mediaRef.current;
        setProducts(parsed.products);
        setMedia(nextMedia);
        await syncToCloud(parsed.products, nextMedia);
        addToast('Backup imported & synced!');
        return true;
      } catch (err) {
        addToast(err.message || 'Could not import JSON backup.', 'error');
        return false;
      }
    },
    [syncToCloud, addToast]
  );

  const value = useMemo(
    () => ({
      products,
      media,
      currency,
      setCurrency,
      cart,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      cloudConfig,
      saveCloudConfig,
      cloudStatus,
      cloudMessage,
      lastSyncedAt,
      syncFromCloud,
      syncToCloud,
      uploadImage,
      upsertProduct,
      deleteProduct,
      updateProductField,
      addProductPhoto,
      removeProductPhoto,
      reorderProductPhoto,
      saveBanner,
      adminPin,
      setAdminPin,
      resetToDefaults,
      exportBackupJson,
      importBackupJson,
      toasts,
      addToast,
    }),
    [
      products,
      media,
      currency,
      cart,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      cloudConfig,
      saveCloudConfig,
      cloudStatus,
      cloudMessage,
      lastSyncedAt,
      syncFromCloud,
      syncToCloud,
      uploadImage,
      upsertProduct,
      deleteProduct,
      updateProductField,
      addProductPhoto,
      removeProductPhoto,
      reorderProductPhoto,
      saveBanner,
      adminPin,
      setAdminPin,
      resetToDefaults,
      exportBackupJson,
      importBackupJson,
      toasts,
      addToast,
    ]
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
};

/* ============================================================================
   8. REUSABLE UI COMPONENTS
============================================================================ */
const TikTokIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const SafeImage = ({ src, alt = 'VNTG Menswear', className = '', fallbackTitle = 'VNTG™', style = {} }) => {
  const [imgSrc, setImgSrc] = useState(src || makeSvgFallbackDataUrl(fallbackTitle));
  useEffect(() => {
    setImgSrc(src || makeSvgFallbackDataUrl(fallbackTitle));
  }, [src, fallbackTitle]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      style={style}
      onError={() => {
        const fb = makeSvgFallbackDataUrl(fallbackTitle);
        if (imgSrc !== fb) setImgSrc(fb);
      }}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};

const BrandLogo = ({ size = 'md', onClick }) => {
  const { media } = useCatalog();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [media.logoUrl]);

  const cls = size === 'sm' ? 'h-9 w-28' : size === 'lg' ? 'h-16 w-48' : 'h-11 w-36';

  const content = failed ? (
    <svg viewBox="0 0 320 90" className="w-full h-full" role="img" aria-label="VNTG — Vintage But Next Gen">
      <defs>
        <linearGradient id="vntgGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9A7B2C" />
          <stop offset="40%" stopColor="#F0CF6E" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>
      <text x="160" y="54" textAnchor="middle" fill="url(#vntgGoldGrad)" fontFamily="Georgia, serif" fontSize="54" fontWeight="700" letterSpacing="8">
        VNTG
      </text>
      <text x="160" y="78" textAnchor="middle" fill="url(#vntgGoldGrad)" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700" letterSpacing="3.8">
        VINTAGE BUT NEXT GEN
      </text>
    </svg>
  ) : (
    <img
      src={media.logoUrl || BRAND_LOGO_URL}
      alt="VNTG™"
      onError={() => setFailed(true)}
      className="h-full w-full object-contain mix-blend-lighten select-none"
    />
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} aria-label="VNTG Home" className={`${cls} inline-flex items-center justify-center focus:outline-none`}>
        {content}
      </button>
    );
  }
  return <div className={`${cls} inline-flex items-center justify-center`}>{content}</div>;
};

const StockBadge = ({ status }) => {
  if (status === 'Sold Out') {
    return <span className="px-2.5 py-0.5 rounded-full bg-[#181818] border border-red-400/70 text-red-200 text-[10px] font-bold uppercase tracking-wider">Sold Out</span>;
  }
  if (status === 'Low Stock') {
    return <span className="px-2.5 py-0.5 rounded-full bg-[#241A05] border border-[#D4AF37] text-[#F0CF6E] text-[10px] font-bold uppercase tracking-wider">Low Stock</span>;
  }
  return null;
};

const ProductCard = ({ product, onOpenProduct, onQuickAdd }) => {
  const { currency } = useCatalog();
  const isSoldOut = product.status === 'Sold Out';
  const cover = (product.images && product.images[0]) || '';
  const colName = (COLLECTION_MAP[product.collection] && COLLECTION_MAP[product.collection].name) || product.collection;

  return (
    <article
      onClick={() => onOpenProduct(product.id)}
      className="group bg-white rounded-2xl border border-[#E7E1D5] hover:border-[#D4AF37] overflow-hidden cursor-pointer transition duration-300 hover:shadow-xl flex flex-col"
    >
      <div className="relative aspect-[4/5] bg-[#121212] overflow-hidden">
        <SafeImage
          src={cover}
          alt={product.name}
          fallbackTitle={colName}
          className={`transition-transform duration-500 group-hover:scale-105 ${isSoldOut ? 'opacity-65 grayscale' : ''}`}
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.badge && !isSoldOut && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#0A0A0A]/90 border border-[#D4AF37]/60 text-[#F0CF6E] text-[10px] font-bold uppercase tracking-wider">
              {product.badge}
            </span>
          )}
          <StockBadge status={product.status} />
        </div>
        {!isSoldOut && (
          <div className="absolute inset-x-3 bottom-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 z-10">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickAdd(product);
              }}
              className="w-full py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider shadow-lg flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Add to Bag
            </button>
          </div>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#9A7B2C]">{colName}</p>
          <h3 className="text-sm font-semibold text-[#0A0A0A] mt-1 line-clamp-2 group-hover:text-[#9A7B2C] transition">{product.name}</h3>
        </div>
        <div className="mt-3 pt-2.5 border-t border-[#F0EAE0] flex items-center justify-between">
          <span className="text-sm font-bold text-[#0A0A0A]">{formatPrice(product.priceNGN, currency)}</span>
          <span className="text-[11px] text-[#7A7367]">{product.sizes ? `${product.sizes.length} sizes` : ''}</span>
        </div>
      </div>
    </article>
  );
};

/* ============================================================================
   9. REPAIRED PHOTO EDITOR MODAL (Upload, Drag-Drop, URL Paste, Adjust)
============================================================================ */
const PhotoEditorModal = ({ open, title, initialUrl = '', onClose, onSave }) => {
  const { uploadImage, addToast } = useCatalog();
  const [tab, setTab] = useState('upload'); // upload | url | adjust
  const [previewUrl, setPreviewUrl] = useState('');
  const [pasteUrl, setPasteUrl] = useState('');
  const [adjustments, setAdjustments] = useState({ ...DEFAULT_ADJUSTMENTS });
  const [uploading, setUploading] = useState(false);
  const [uploadState, setUploadState] = useState('idle'); // idle | success | error | local
  const [errorMessage, setErrorMessage] = useState('');
  const [lastFile, setLastFile] = useState(null);
  const [lastLocalDataUrl, setLastLocalDataUrl] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTab('upload');
      setPreviewUrl(initialUrl || '');
      setPasteUrl(initialUrl && initialUrl.startsWith('http') ? initialUrl : '');
      setAdjustments({ ...DEFAULT_ADJUSTMENTS });
      setUploading(false);
      setUploadState('idle');
      setErrorMessage('');
      setLastFile(null);
      setLastLocalDataUrl('');
      setDragActive(false);
    }
  }, [open, initialUrl]);

  if (!open) return null;

  const processUpload = async (file) => {
    if (!file) return;
    setLastFile(file);
    setUploading(true);
    setUploadState('idle');
    setErrorMessage('');
    try {
      const compressed = await compressImageFile(file, 1200, 0.82);
      setLastLocalDataUrl(compressed.dataUrl);
      const uploaded = await uploadToCloudinary(compressed.blob, null);
      setPreviewUrl(uploaded.url);
      setPasteUrl(uploaded.url);
      setUploadState('success');
      addToast('Uploaded to Cloudinary!');
    } catch (err) {
      setUploadState('error');
      setErrorMessage(err.message || 'Cloudinary upload failed.');
      try {
        const res = await uploadImage(file);
        if (res && res.url) {
          setPreviewUrl(res.url);
          setUploadState('success');
          setErrorMessage('');
        }
      } catch (innerErr) {
        setErrorMessage(innerErr.message || err.message || 'Cloudinary upload failed.');
      }
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = ''; // Always reset so picking the same photo twice fires onChange
    if (file) processUpload(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) processUpload(file);
  };

  const handleApplyPasteUrl = () => {
    const clean = pasteUrl.trim();
    if (!clean || (!clean.startsWith('https://') && !clean.startsWith('http://') && !clean.startsWith('./') && !clean.startsWith('data:image/'))) {
      setErrorMessage('Enter a valid https:// image URL.');
      setUploadState('error');
      return;
    }
    setPreviewUrl(clean);
    setErrorMessage('');
    setUploadState('idle');
    addToast('Image URL loaded.', 'info');
  };

  const handleUseLocalOnly = () => {
    if (!lastLocalDataUrl) return;
    setPreviewUrl(lastLocalDataUrl);
    setUploadState('local');
    setErrorMessage('');
    addToast('Using temporary local preview (won’t sync to other devices).', 'info');
  };

  const handleConfirmSave = async () => {
    if (!previewUrl) {
      setErrorMessage('Please upload a photo or paste an image URL first.');
      setUploadState('error');
      return;
    }
    // Safe CORS-aware save: preserve URL + filter metadata if canvas export isn't allowed
    await onSave(previewUrl, adjustments);
    onClose();
  };

  const shortCloudUrl = previewUrl.includes('res.cloudinary.com')
    ? `res.cloudinary.com/.../${previewUrl.split('/').slice(-2).join('/')}`
    : previewUrl;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => !uploading && onClose()} />
      <div className="relative z-10 w-full max-w-3xl max-h-[92vh] bg-[#121212] border border-[#D4AF37]/50 rounded-2xl overflow-hidden flex flex-col text-[#FAF8F4] shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 bg-[#0A0A0A] border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Cloudinary Media Studio</p>
            <h3 className="font-serif text-lg font-semibold">{title || 'Add / Edit Photo'}</h3>
          </div>
          <button
            type="button"
            disabled={uploading}
            onClick={onClose}
            className="p-2 rounded-lg text-[#CFC9BC] hover:text-white disabled:opacity-40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-5 pt-2 bg-[#0A0A0A] border-b border-white/10 flex gap-2">
          {[
            { id: 'upload', label: 'Upload Photo', icon: UploadCloud },
            { id: 'url', label: 'Paste URL', icon: Link2 },
            { id: 'adjust', label: 'Adjust / Focal', icon: Filter },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                  tab === t.id ? 'border-[#D4AF37] text-[#F0CF6E]' : 'border-transparent text-[#9A9386] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 grid md:grid-cols-12 gap-5">
          {/* Preview Column */}
          <div className="md:col-span-6 space-y-3">
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#0A0A0A] border border-white/15 relative">
              {previewUrl ? (
                <SafeImage
                  src={previewUrl}
                  alt="Preview"
                  style={{
                    filter: buildCssFilter(adjustments),
                    objectPosition: buildObjectPosition(adjustments.focalPoint),
                  }}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-[#7A7367] p-6 text-center gap-2">
                  <Image className="w-10 h-10 text-[#D4AF37]/50" />
                  <p className="text-xs">No photo selected yet</p>
                </div>
              )}
              {uploading && (
                <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center gap-3 p-4 text-center">
                  <RefreshCw className="w-7 h-7 text-[#F0CF6E] animate-spin" />
                  <p className="text-xs font-bold text-[#F0CF6E]">Compressing &amp; uploading to Cloudinary...</p>
                </div>
              )}
            </div>

            {uploadState === 'success' && (
              <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-400/60 text-xs text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <p className="font-bold">Uploaded to Cloudinary!</p>
                  <p className="truncate text-[11px] opacity-85">{shortCloudUrl}</p>
                </div>
              </div>
            )}

            {uploadState === 'local' && (
              <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-400/60 text-xs text-amber-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>Using temporary local preview only. This image will not sync to other devices until uploaded to Cloudinary.</p>
              </div>
            )}

            {uploadState === 'error' && errorMessage && (
              <div className="p-3 rounded-xl bg-red-950/80 border border-red-400/70 text-xs text-red-200 space-y-2.5">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>{errorMessage}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {lastFile && (
                    <button
                      type="button"
                      onClick={() => processUpload(lastFile)}
                      className="px-3 py-1.5 rounded-lg bg-red-500/30 hover:bg-red-500/50 border border-red-300/50 text-[11px] font-bold"
                    >
                      Retry Upload
                    </button>
                  )}
                  {lastLocalDataUrl && (
                    <button
                      type="button"
                      onClick={handleUseLocalOnly}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-[11px] font-bold"
                    >
                      Use Local Preview Only
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Controls Column */}
          <div className="md:col-span-6 space-y-4">
            {tab === 'upload' && (
              <div className="space-y-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center transition space-y-3 ${
                    dragActive ? 'border-[#F0CF6E] bg-[#D4AF37]/15' : 'border-white/20 bg-[#0A0A0A]'
                  }`}
                >
                  <Upload className="w-8 h-8 text-[#D4AF37] mx-auto" />
                  <p className="text-sm font-semibold">Drag &amp; drop a photo here</p>
                  <p className="text-xs text-[#9A9386]">Auto-compressed to max 1200px JPEG and uploaded to Cloudinary.</p>
                  <button
                    type="button"
                    disabled={uploading}
                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider disabled:opacity-50"
                  >
                    {uploading ? 'Uploading...' : 'Choose Photo'}
                  </button>
                </div>
                <p className="text-[11px] text-[#9A9386]">Supports JPG, PNG, WebP, HEIC, AVIF, and GIF (max 8 MB after compression).</p>
              </div>
            )}

            {tab === 'url' && (
              <div className="space-y-3">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#F0CF6E]">Image URL</label>
                <input
                  type="url"
                  value={pasteUrl}
                  onChange={(e) => setPasteUrl(e.target.value)}
                  placeholder="https://res.cloudinary.com/..."
                  className="w-full px-3.5 py-3 rounded-xl bg-[#0A0A0A] border border-white/20 text-xs focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyPasteUrl}
                  className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider"
                >
                  Load Preview
                </button>
              </div>
            )}

            {tab === 'adjust' && (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F0CF6E] mb-2">Focal Point</p>
                  <div className="grid grid-cols-3 gap-2">
                    {['top', 'center', 'bottom'].map((fp) => (
                      <button
                        key={fp}
                        type="button"
                        onClick={() => setAdjustments((prev) => ({ ...prev, focalPoint: fp }))}
                        className={`py-2 rounded-lg text-xs font-bold capitalize border ${
                          adjustments.focalPoint === fp
                            ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#F0CF6E]'
                            : 'bg-[#0A0A0A] border-white/15 text-[#CFC9BC]'
                        }`}
                      >
                        {fp}
                      </button>
                    ))}
                  </div>
                </div>
                {[
                  { key: 'brightness', label: 'Brightness', min: 60, max: 140 },
                  { key: 'contrast', label: 'Contrast', min: 60, max: 150 },
                  { key: 'saturate', label: 'Saturation', min: 0, max: 160 },
                  { key: 'sepia', label: 'Warmth', min: 0, max: 60 },
                ].map((s) => (
                  <label key={s.key} className="block text-xs">
                    <span className="flex justify-between mb-1">
                      <span>{s.label}</span>
                      <span className="text-[#F0CF6E]">{adjustments[s.key]}%</span>
                    </span>
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      value={adjustments[s.key]}
                      onChange={(e) => setAdjustments((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))}
                      className="w-full accent-[#D4AF37]"
                    />
                  </label>
                ))}
                <button
                  type="button"
                  onClick={() => setAdjustments({ ...DEFAULT_ADJUSTMENTS })}
                  className="text-xs font-semibold text-[#9A9386] hover:text-white underline"
                >
                  Reset adjustments
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-[#0A0A0A] border-t border-white/10 flex justify-end gap-2">
          <button
            type="button"
            disabled={uploading}
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#CFC9BC] hover:text-white disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={uploading || !previewUrl}
            onClick={handleConfirmSave}
            className="px-6 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider disabled:opacity-40"
          >
            Save Photo to Store
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   10. HIDDEN BACKDOOR ADMIN CMS (PIN Lock + Full Drawer)
============================================================================ */
const PinModal = ({ open, onClose, onUnlocked }) => {
  const { adminPin } = useCatalog();
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (pin.trim() === adminPin) {
      setPin('');
      setErr('');
      onUnlocked();
    } else {
      setErr('Incorrect Admin PIN.');
    }
  };

  return (
    <div className="fixed inset-0 z-[65] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-sm bg-[#121212] border border-[#D4AF37]/50 rounded-2xl p-6 text-[#FAF8F4] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#F0CF6E] font-bold">
            <Lock className="w-5 h-5" /> VNTG™ Backdoor
          </div>
          <button type="button" onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <input
            type="password"
            autoFocus
            value={pin}
            onChange={(e) => { setPin(e.target.value); setErr(''); }}
            placeholder="Enter Admin PIN"
            className="w-full px-4 py-3 rounded-xl bg-[#0A0A0A] border border-white/15 text-sm focus:border-[#D4AF37] focus:outline-none"
          />
          {err && <p className="text-xs text-red-400">{err}</p>}
          <button type="submit" className="w-full py-3 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2">
            <Unlock className="w-4 h-4" /> Unlock CMS
          </button>
        </form>
        <p className="text-[11px] text-[#9A9386] text-center">Default PIN: {DEFAULT_ADMIN_PIN}</p>
      </div>
    </div>
  );
};

const AdminPortalDrawer = ({ open, onClose, onLock }) => {
  const {
    products,
    media,
    cloudConfig,
    saveCloudConfig,
    cloudStatus,
    cloudMessage,
    lastSyncedAt,
    syncFromCloud,
    syncToCloud,
    upsertProduct,
    deleteProduct,
    updateProductField,
    addProductPhoto,
    removeProductPhoto,
    reorderProductPhoto,
    saveBanner,
    setAdminPin,
    resetToDefaults,
    exportBackupJson,
    importBackupJson,
    addToast,
  } = useCatalog();

  // ALL hooks declared unconditionally before any early return
  const [tab, setTab] = useState('products'); // products | banners | cloud | access
  const [search, setSearch] = useState('');
  const [filterCol, setFilterCol] = useState('all');
  const [editingProduct, setEditingProduct] = useState(null); // draft object or null
  const [photoModal, setPhotoModal] = useState(null); // { title, initialUrl, onSave }
  const [cfgDraft, setCfgDraft] = useState(cloudConfig);
  const [testResult, setTestResult] = useState(null);
  const [pinDraft, setPinDraft] = useState('');
  const importInputRef = useRef(null);
  const presetTestInputRef = useRef(null);

  useEffect(() => {
    setCfgDraft(cloudConfig);
  }, [cloudConfig, open]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (filterCol !== 'all' && p.collection !== filterCol) return false;
      if (q && !`${p.name} ${p.collection} ${p.status}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, search, filterCol]);

  if (!open) return null;

  const startNewProduct = () => {
    setEditingProduct({
      id: `vntg-${Date.now()}`,
      isNew: true,
      name: '',
      collection: 't-shirts',
      priceNGN: 45000,
      status: 'In Stock',
      badge: 'New Drop',
      featured: false,
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      fabric: '',
      description: '',
      images: [],
    });
  };

  const handleDuplicate = async (prod) => {
    const copy = {
      ...prod,
      id: `vntg-${Date.now()}`,
      name: `${prod.name} (Copy)`,
      featured: false,
    };
    await upsertProduct(copy);
  };

  const handleSaveDraft = async (e) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) {
      addToast('Product name is required.', 'error');
      return;
    }
    const { isNew, ...clean } = editingProduct;
    await upsertProduct({
      ...clean,
      name: clean.name.trim(),
      priceNGN: Number(clean.priceNGN) || 0,
      images: Array.isArray(clean.images) ? clean.images : [],
    });
    setEditingProduct(null);
  };

  const handleTestCloudinaryPreset = async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setTestResult({ ok: true, message: 'Testing Cloudinary upload...' });
    try {
      await saveCloudConfig(cfgDraft);
      const comp = await compressImageFile(file, 800, 0.8);
      const res = await uploadToCloudinary(comp.blob, cfgDraft);
      setTestResult({ ok: true, message: `Cloudinary OK! Uploaded: ${res.url}` });
      addToast('Cloudinary preset verified!');
    } catch (err) {
      setTestResult({ ok: false, message: err.message || 'Cloudinary test failed.' });
      addToast(err.message || 'Cloudinary test failed.', 'error');
    }
  };

  const bannerSlots = [
    { key: 'heroBanner', label: 'Hero Banner', url: media.heroBanner },
    { key: 'aboutBanner', label: 'About Banner', url: media.aboutBanner },
    { key: 'lookbookBanner', label: 'Lookbook Banner', url: media.lookbookBanner },
    { key: 'logoUrl', label: 'Brand Logo', url: media.logoUrl },
    ...COLLECTIONS.map((c) => ({
      key: `collectionCovers.${c.id}`,
      label: `Cover: ${c.name}`,
      url: (media.collectionCovers && media.collectionCovers[c.id]) || '',
    })),
  ];

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-4xl bg-[#0F0F0F] border-l border-[#D4AF37]/45 h-full flex flex-col text-[#FAF8F4]">
        {/* Header */}
        <div className="px-5 py-4 bg-[#0A0A0A] border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Private Backdoor CMS</p>
            <h2 className="font-serif text-xl font-semibold">VNTG™ Admin Portal</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${
              cloudStatus === 'connected'
                ? 'bg-emerald-950/70 border-emerald-400/50 text-emerald-200'
                : cloudStatus === 'error'
                ? 'bg-red-950/70 border-red-400/50 text-red-200'
                : 'bg-white/10 border-white/20 text-[#CFC9BC]'
            }`}>
              {cloudStatus === 'connected' ? <Cloud className="w-3 h-3" /> : <CloudOff className="w-3 h-3" />}
              {cloudStatus === 'connected' ? 'Live Cloud' : cloudStatus}
            </span>
            <button type="button" onClick={onClose} className="p-2 text-[#CFC9BC] hover:text-white"><X className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-2 bg-[#0A0A0A] border-b border-white/10 flex gap-2 overflow-x-auto">
          {[
            { id: 'products', label: `Products (${products.length})`, icon: Layers },
            { id: 'banners', label: 'Site Banners & Covers', icon: Image },
            { id: 'cloud', label: 'Cloud & Backup', icon: Database },
            { id: 'access', label: 'Access & PIN', icon: Shield },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => { setTab(t.id); setEditingProduct(null); }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider border-b-2 whitespace-nowrap ${
                  tab === t.id ? 'border-[#D4AF37] text-[#F0CF6E]' : 'border-transparent text-[#9A9386]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {tab === 'products' && !editingProduct && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products..."
                  className="flex-1 px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs focus:border-[#D4AF37] focus:outline-none"
                />
                <select
                  value={filterCol}
                  onChange={(e) => setFilterCol(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs"
                >
                  <option value="all">All Collections</option>
                  {COLLECTIONS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <button
                  type="button"
                  onClick={startNewProduct}
                  className="px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add New Product
                </button>
              </div>

              <div className="space-y-3">
                {filteredProducts.map((p) => (
                  <div key={p.id} className="bg-[#181818] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="w-16 h-20 rounded-xl overflow-hidden bg-[#0A0A0A] shrink-0">
                      <SafeImage src={p.images && p.images[0]} alt={p.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">{p.collection}</p>
                      <h4 className="text-sm font-semibold truncate">{p.name}</h4>
                      <p className="text-xs text-[#CFC9BC]">{formatPrice(p.priceNGN, 'NGN')} · {(p.images || []).length} photos</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={p.status}
                        onChange={(e) => updateProductField(p.id, 'status', e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#0A0A0A] border border-white/20 text-xs"
                      >
                        {STOCK_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <button
                        type="button"
                        onClick={() => setEditingProduct({ ...p, isNew: false })}
                        className="px-3 py-1.5 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#F0CF6E] text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicate(p)}
                        className="px-2.5 py-1.5 rounded-lg border border-white/20 text-xs"
                        title="Duplicate"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        className="p-1.5 rounded-lg border border-red-500/40 text-red-400"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'products' && editingProduct && (
            <form onSubmit={handleSaveDraft} className="space-y-5">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F0CF6E] hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to Products
                </button>
                <span className="text-xs text-[#9A9386]">{editingProduct.isNew ? 'Creating New Product' : `Editing ${editingProduct.id}`}</span>
              </div>

              {/* Dedicated Multi-Photo Gallery Manager */}
              <div className="bg-[#181818] border border-[#D4AF37]/35 rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-[#F0CF6E]">Product Photos ({(editingProduct.images || []).length})</h4>
                    <p className="text-[11px] text-[#9A9386]">First image is shown as the Cover photo across the store.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setPhotoModal({
                        title: `Add Photo — ${editingProduct.name || 'New Product'}`,
                        initialUrl: '',
                        onSave: async (url) => {
                          setEditingProduct((prev) => ({
                            ...prev,
                            images: [...(prev.images || []), url],
                          }));
                          if (!editingProduct.isNew) {
                            await addProductPhoto(editingProduct.id, url, false);
                          }
                        },
                      })
                    }
                    className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> + Add Photo
                  </button>
                </div>

                {(editingProduct.images || []).length === 0 ? (
                  <div className="p-6 rounded-xl bg-[#0A0A0A] border border-dashed border-white/20 text-center text-xs text-[#9A9386]">
                    No photos yet. Click <strong>+ Add Photo</strong> to upload via Cloudinary or paste a URL.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {editingProduct.images.map((imgUrl, idx) => (
                      <div key={`${imgUrl}-${idx}`} className={`bg-[#0A0A0A] rounded-xl overflow-hidden border ${idx === 0 ? 'border-[#D4AF37]' : 'border-white/15'}`}>
                        <div className="relative aspect-[4/5]">
                          <SafeImage src={imgUrl} alt={`Photo ${idx + 1}`} />
                          {idx === 0 && (
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#D4AF37] text-[#0A0A0A] text-[9px] font-extrabold uppercase">
                              COVER
                            </span>
                          )}
                        </div>
                        <div className="p-1.5 flex items-center justify-between gap-1 bg-[#121212]">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={async () => {
                              setEditingProduct((prev) => {
                                const arr = [...prev.images];
                                const [m] = arr.splice(idx, 1);
                                arr.splice(idx - 1, 0, m);
                                return { ...prev, images: arr };
                              });
                              if (!editingProduct.isNew) await reorderProductPhoto(editingProduct.id, idx, idx - 1);
                            }}
                            title="Move Left"
                            className="p-1 text-[#CFC9BC] hover:text-white disabled:opacity-25"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === editingProduct.images.length - 1}
                            onClick={async () => {
                              setEditingProduct((prev) => {
                                const arr = [...prev.images];
                                const [m] = arr.splice(idx, 1);
                                arr.splice(idx + 1, 0, m);
                                return { ...prev, images: arr };
                              });
                              if (!editingProduct.isNew) await reorderProductPhoto(editingProduct.id, idx, idx + 1);
                            }}
                            title="Move Right"
                            className="p-1 text-[#CFC9BC] hover:text-white disabled:opacity-25"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                          {idx !== 0 && (
                            <button
                              type="button"
                              onClick={async () => {
                                setEditingProduct((prev) => {
                                  const arr = [...prev.images];
                                  const [m] = arr.splice(idx, 1);
                                  arr.unshift(m);
                                  return { ...prev, images: arr };
                                });
                                if (!editingProduct.isNew) await reorderProductPhoto(editingProduct.id, idx, 0);
                              }}
                              title="Make Cover"
                              className="p-1 text-[#F0CF6E] hover:text-white"
                            >
                              <Star className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setPhotoModal({
                                title: `Edit Photo ${idx + 1}`,
                                initialUrl: imgUrl,
                                onSave: async (newUrl) => {
                                  const nextImgs = editingProduct.images.map((u, i) => (i === idx ? newUrl : u));
                                  setEditingProduct((prev) => ({ ...prev, images: nextImgs }));
                                  if (!editingProduct.isNew) await updateProductField(editingProduct.id, 'images', nextImgs);
                                },
                              })
                            }
                            title="Edit Photo"
                            className="p-1 text-[#F0CF6E] hover:text-white"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              setEditingProduct((prev) => ({
                                ...prev,
                                images: prev.images.filter((_, i) => i !== idx),
                              }));
                              if (!editingProduct.isNew) await removeProductPhoto(editingProduct.id, idx);
                            }}
                            title="Delete Photo"
                            className="p-1 text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 bg-[#181818] border border-white/10 rounded-2xl p-4">
                <label className="block text-xs space-y-1">
                  <span className="text-[#CFC9BC] font-bold">Product Name *</span>
                  <input
                    type="text"
                    required
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15"
                  />
                </label>
                <label className="block text-xs space-y-1">
                  <span className="text-[#CFC9BC] font-bold">Collection</span>
                  <select
                    value={editingProduct.collection}
                    onChange={(e) => setEditingProduct((prev) => ({ ...prev, collection: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15"
                  >
                    {COLLECTIONS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </label>
                <label className="block text-xs space-y-1">
                  <span className="text-[#CFC9BC] font-bold">Price (NGN)</span>
                  <input
                    type="number"
                    min={0}
                    value={editingProduct.priceNGN}
                    onChange={(e) => setEditingProduct((prev) => ({ ...prev, priceNGN: Number(e.target.value) }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15"
                  />
                </label>
                <label className="block text-xs space-y-1">
                  <span className="text-[#CFC9BC] font-bold">Stock Status</span>
                  <select
                    value={editingProduct.status}
                    onChange={(e) => setEditingProduct((prev) => ({ ...prev, status: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15"
                  >
                    {STOCK_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <label className="block text-xs space-y-1 sm:col-span-2">
                  <span className="text-[#CFC9BC] font-bold">Sizes (comma-separated)</span>
                  <input
                    type="text"
                    value={(editingProduct.sizes || []).join(', ')}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({
                        ...prev,
                        sizes: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15"
                  />
                </label>
                <label className="block text-xs space-y-1 sm:col-span-2">
                  <span className="text-[#CFC9BC] font-bold">Description</span>
                  <textarea
                    rows={3}
                    value={editingProduct.description || ''}
                    onChange={(e) => setEditingProduct((prev) => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setEditingProduct(null)} className="px-4 py-2.5 text-xs text-[#CFC9BC]">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider">
                  Save Product
                </button>
              </div>
            </form>
          )}

          {tab === 'banners' && (
            <div className="grid sm:grid-cols-2 gap-4">
              {bannerSlots.map((slot) => (
                <div key={slot.key} className="bg-[#181818] border border-white/10 rounded-2xl overflow-hidden">
                  <div className="aspect-[16/10] bg-[#0A0A0A]">
                    <SafeImage src={slot.url} alt={slot.label} />
                  </div>
                  <div className="p-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold truncate">{slot.label}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoModal({
                          title: slot.label,
                          initialUrl: slot.url,
                          onSave: (url) => saveBanner(slot.key, url),
                        })
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold shrink-0"
                    >
                      Replace
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'cloud' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#181818] border border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#F0CF6E]">
                  {cloudStatus === 'connected' ? <Cloud className="w-4 h-4" /> : <CloudOff className="w-4 h-4" />}
                  {cloudStatus === 'connected' ? 'Connected — Live Cloud' : 'Local Preview Mode'}
                </div>
                {lastSyncedAt && <span className="text-[11px] text-[#9A9386]">Last sync: {new Date(lastSyncedAt).toLocaleString()}</span>}
              </div>
              {cloudMessage && <p className="text-xs text-[#CFC9BC]">{cloudMessage}</p>}

              <div className="bg-[#181818] border border-white/10 rounded-2xl p-4 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F0CF6E]">Firebase Firestore REST</h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={cfgDraft.projectId || ''}
                    onChange={(e) => setCfgDraft((prev) => ({ ...prev, projectId: e.target.value }))}
                    placeholder="Firebase projectId"
                    className="px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs"
                  />
                  <input
                    type="text"
                    value={cfgDraft.apiKey || ''}
                    onChange={(e) => setCfgDraft((prev) => ({ ...prev, apiKey: e.target.value }))}
                    placeholder="Firebase apiKey"
                    className="px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs"
                  />
                </div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#F0CF6E] pt-2">Cloudinary Unsigned Uploads</h4>
                <div className="grid sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={cfgDraft.cloudName || ''}
                    onChange={(e) => setCfgDraft((prev) => ({ ...prev, cloudName: e.target.value }))}
                    placeholder="Cloud Name"
                    className="px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs"
                  />
                  <input
                    type="text"
                    value={cfgDraft.uploadPreset || ''}
                    onChange={(e) => setCfgDraft((prev) => ({ ...prev, uploadPreset: e.target.value }))}
                    placeholder="Upload Preset"
                    className="px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs"
                  />
                  <input
                    type="text"
                    value={cfgDraft.folder || ''}
                    onChange={(e) => setCfgDraft((prev) => ({ ...prev, folder: e.target.value }))}
                    placeholder="Folder (optional)"
                    className="px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs"
                  />
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await saveCloudConfig(cfgDraft);
                      const res = await syncFromCloud(cfgDraft);
                      setTestResult(res);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Test Firestore Sync
                  </button>
                  <input
                    ref={presetTestInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleTestCloudinaryPreset}
                  />
                  <button
                    type="button"
                    onClick={() => presetTestInputRef.current && presetTestInputRef.current.click()}
                    className="px-4 py-2.5 rounded-xl border border-[#D4AF37] text-[#F0CF6E] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <UploadCloud className="w-3.5 h-3.5" /> Test Cloudinary Preset
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await saveCloudConfig(cfgDraft);
                      const res = await syncToCloud(null, null, cfgDraft);
                      setTestResult({ ok: res.ok, message: res.ok ? 'Published current catalog to Firestore!' : res.error });
                    }}
                    className="px-4 py-2.5 rounded-xl border border-white/25 text-xs font-bold"
                  >
                    Push Local → Cloud
                  </button>
                </div>

                {testResult && (
                  <p className={`text-xs p-3 rounded-xl border break-all ${
                    testResult.ok ? 'bg-emerald-950/60 border-emerald-400/50 text-emerald-200' : 'bg-red-950/60 border-red-400/50 text-red-200'
                  }`}>
                    {testResult.message}
                  </p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <button type="button" onClick={exportBackupJson} className="py-3 rounded-xl border border-[#D4AF37]/60 text-[#F0CF6E] text-xs font-bold inline-flex items-center justify-center gap-1.5">
                  <Download className="w-4 h-4" /> Export JSON Backup
                </button>
                <div>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files && e.target.files[0];
                      e.target.value = '';
                      if (f) {
                        const r = new FileReader();
                        r.onload = () => importBackupJson(String(r.result));
                        r.readAsText(f);
                      }
                    }}
                  />
                  <button type="button" onClick={() => importInputRef.current && importInputRef.current.click()} className="w-full py-3 rounded-xl border border-[#D4AF37] text-[#F0CF6E] text-xs font-bold inline-flex items-center justify-center gap-1.5">
                    <Upload className="w-4 h-4" /> Import JSON Backup
                  </button>
                </div>
              </div>

              <button type="button" onClick={resetToDefaults} className="px-4 py-2.5 rounded-xl border border-red-500/40 text-red-300 text-xs font-bold">
                Reset Catalog to Defaults
              </button>
            </div>
          )}

          {tab === 'access' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#181818] border border-white/10 space-y-2 text-xs">
                <p className="font-bold text-[#F0CF6E]">Secret Access Cheat-Sheet</p>
                <p className="text-[#CFC9BC]">• URL hash: <code>#admin</code> or <code>#backdoor</code> (or <code>?admin=1</code>)</p>
                <p className="text-[#CFC9BC]">• Shortcut: <code>Ctrl+Shift+A</code> / <code>Cmd+Shift+A</code> / <code>Alt+Shift+A</code></p>
                <p className="text-[#CFC9BC]">• Mobile: 5 quick taps on the footer copyright text</p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (setAdminPin(pinDraft)) setPinDraft('');
                }}
                className="flex gap-2"
              >
                <input
                  type="password"
                  value={pinDraft}
                  onChange={(e) => setPinDraft(e.target.value)}
                  placeholder="New Admin PIN (min 4 chars)"
                  className="flex-1 px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs"
                />
                <button type="submit" className="px-4 py-2.5 rounded-xl bg-[#D4AF37] text-[#0A0A0A] text-xs font-bold">Update PIN</button>
              </form>
              <button
                type="button"
                onClick={onLock}
                className="px-4 py-2.5 rounded-xl border border-white/20 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" /> Lock Admin Session
              </button>
            </div>
          )}
        </div>
      </aside>

      <PhotoEditorModal
        open={Boolean(photoModal)}
        title={photoModal && photoModal.title}
        initialUrl={photoModal && photoModal.initialUrl}
        onClose={() => setPhotoModal(null)}
        onSave={async (url) => {
          if (photoModal && photoModal.onSave) await photoModal.onSave(url);
        }}
      />
    </div>
  );
};

/* ============================================================================
   11. CART DRAWER & WHATSAPP CHECKOUT
============================================================================ */
const CartDrawer = ({ open, onClose }) => {
  const { cart, currency, updateCartQty, removeFromCart, clearCart, addToast } = useCatalog();
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', note: '' });
  const [confirmedText, setConfirmedText] = useState('');

  if (!open) return null;

  const totalNGN = cart.reduce((sum, i) => sum + i.priceNGN * i.qty, 0);
  const totalFormatted = formatPrice(totalNGN, currency);

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Hello ${BRAND_NAME}! I would like to place an order:`,
      '',
      '*ITEMS*',
      ...cart.map(
        (i, idx) =>
          `${idx + 1}. ${i.name} | Size: ${i.size} | Qty: ${i.qty} | ${formatPrice(i.priceNGN * i.qty, currency)}`
      ),
      '',
      `*Order Total:* ${totalFormatted} (${currency})`,
      '',
      '*CUSTOMER*',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Address: ${form.address}`,
      ...(form.note ? [`Note: ${form.note}`] : []),
      '',
      'Please confirm availability and delivery fee. Thank you!',
    ];
    const orderText = lines.join('\n');
    setConfirmedText(orderText);
    try {
      window.open(buildWhatsAppUrl(orderText), '_blank', 'noopener,noreferrer');
    } catch (err) {
      // Fallback copy shown below
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F4] h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 bg-[#0A0A0A] border-b border-[#D4AF37]/30 text-[#FAF8F4] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Your Bag</p>
            <h3 className="font-serif text-xl font-semibold">{checkoutMode ? 'WhatsApp Checkout' : 'Shopping Bag'}</h3>
          </div>
          <button type="button" onClick={onClose}><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {confirmedText ? (
            <div className="bg-[#0A0A0A] text-[#FAF8F4] border border-[#D4AF37]/50 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#F0CF6E] font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" /> Order Ready on WhatsApp
              </div>
              <pre className="text-xs text-[#CFC9BC] whitespace-pre-wrap font-mono bg-[#121212] p-3 rounded-xl max-h-60 overflow-y-auto">{confirmedText}</pre>
              <a
                href={buildWhatsAppUrl(confirmedText)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#D4AF37] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-4 h-4" /> Open WhatsApp
              </a>
              <button
                type="button"
                onClick={async () => {
                  await safeCopy(confirmedText);
                  addToast('Order message copied!');
                }}
                className="w-full py-2.5 rounded-xl border border-[#D4AF37] text-[#F0CF6E] text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" /> Copy Order Message
              </button>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setConfirmedText('');
                  setCheckoutMode(false);
                  onClose();
                }}
                className="w-full text-xs text-[#9A9386] underline"
              >
                Done &amp; Clear Bag
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#D4AF37]" />
              <p className="font-serif text-xl font-semibold">Your bag is empty</p>
            </div>
          ) : checkoutMode ? (
            <form onSubmit={handleWhatsAppSubmit} className="space-y-3">
              <button type="button" onClick={() => setCheckoutMode(false)} className="text-xs font-bold text-[#9A7B2C] inline-flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Bag
              </button>
              <input type="text" required placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#E0D9CA] text-sm" />
              <input type="tel" required placeholder="Phone / WhatsApp *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#E0D9CA] text-sm" />
              <input type="text" required placeholder="Delivery Address *" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#E0D9CA] text-sm" />
              <textarea rows={2} placeholder="Order Note (optional)" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#E0D9CA] text-sm" />
              <button type="submit" className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider">
                Send Order on WhatsApp ({totalFormatted})
              </button>
            </form>
          ) : (
            cart.map((item) => (
              <div key={item.key} className="bg-white border border-[#E7E1D5] rounded-2xl p-3 flex gap-3">
                <div className="w-16 h-20 rounded-xl overflow-hidden bg-[#121212] shrink-0">
                  <SafeImage src={item.image} alt={item.name} />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex justify-between gap-2">
                    <p className="text-sm font-semibold line-clamp-1">{item.name}</p>
                    <button type="button" onClick={() => removeFromCart(item.key)} className="text-[#9A9386] hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <p className="text-xs text-[#7A7367]">Size: {item.size}</p>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#DCD5C7] rounded-lg">
                      <button type="button" onClick={() => updateCartQty(item.key, -1)} className="p-1"><Minus className="w-3 h-3" /></button>
                      <span className="px-2 text-xs font-bold">{item.qty}</span>
                      <button type="button" onClick={() => updateCartQty(item.key, 1)} className="p-1"><Plus className="w-3 h-3" /></button>
                    </div>
                    <span className="text-sm font-bold">{formatPrice(item.priceNGN * item.qty, currency)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && !checkoutMode && !confirmedText && (
          <div className="p-5 bg-white border-t border-[#E7E1D5] space-y-3">
            <div className="flex justify-between text-base font-bold">
              <span>Total</span>
              <span>{totalFormatted}</span>
            </div>
            <p className="text-xs text-[#7A7367]">Delivery fee will be confirmed on WhatsApp based on your location.</p>
            <button type="button" onClick={() => setCheckoutMode(true)} className="w-full py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider">
              Proceed to WhatsApp Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

/* ============================================================================
   12. PUBLIC STOREFRONT SHELL (8 Views)
============================================================================ */
const StoreShell = () => {
  const { products, media, currency, setCurrency, cart, addToCart, toasts } = useCatalog();
  const [view, setView] = useState('home'); // home | shop | collection | product | lookbook | about | size-guide
  const [activeCollection, setActiveCollection] = useState('all');
  const [activeProductId, setActiveProductId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [detailImgIdx, setDetailImgIdx] = useState(0);
  const [detailSize, setDetailSize] = useState('');
  const tapRef = useRef({ count: 0, timer: null });

  const openBackdoor = useCallback(() => {
    if (adminUnlocked) setAdminOpen(true);
    else setPinModalOpen(true);
  }, [adminUnlocked]);

  useEffect(() => {
    const checkHash = () => {
      try {
        const h = (window.location.hash || '').toLowerCase();
        const q = new URLSearchParams(window.location.search || '');
        if (h === '#admin' || h === '#backdoor' || q.get('admin') === '1') {
          openBackdoor();
        }
      } catch (e) {
        // ignore
      }
    };
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey || e.altKey) && e.shiftKey && String(e.key || '').toLowerCase() === 'a') {
        e.preventDefault();
        openBackdoor();
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', checkHash);
      window.removeEventListener('keydown', onKey);
    };
  }, [openBackdoor]);

  const handleFooterTap = () => {
    tapRef.current.count += 1;
    if (tapRef.current.timer) window.clearTimeout(tapRef.current.timer);
    if (tapRef.current.count >= 5) {
      tapRef.current.count = 0;
      openBackdoor();
      return;
    }
    tapRef.current.timer = window.setTimeout(() => {
      tapRef.current.count = 0;
    }, 2000);
  };

  const navigate = (nextView, col = 'all') => {
    setView(nextView);
    if (col) setActiveCollection(col);
    setMobileMenuOpen(false);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      // ignore
    }
  };

  const openProduct = (id) => {
    setActiveProductId(id);
    setDetailImgIdx(0);
    const p = products.find((x) => x.id === id);
    setDetailSize((p && p.sizes && p.sizes[0]) || '');
    navigate('product');
  };

  const visibleProducts = useMemo(() => products.filter((p) => p.status !== 'Hidden'), [products]);

  const filteredShopProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = visibleProducts.filter((p) => {
      if (activeCollection !== 'all' && p.collection !== activeCollection) return false;
      if (q && !`${p.name} ${p.collection} ${p.description}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceNGN - b.priceNGN);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceNGN - a.priceNGN);
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [visibleProducts, activeCollection, searchQuery, sortBy]);

  const activeProduct = products.find((p) => p.id === activeProductId) || visibleProducts[0];
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#0A0A0A] font-sans">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 text-[#FAF8F4]">
              <Menu className="w-5 h-5" />
            </button>
            <BrandLogo size="md" onClick={() => navigate('home')} />
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-[#DDD7CA]">
            {[
              { id: 'home', label: 'Home' },
              { id: 'shop', label: 'Shop' },
              { id: 'collection', label: 'Collections' },
              { id: 'lookbook', label: 'Lookbook' },
              { id: 'about', label: 'About' },
              { id: 'size-guide', label: 'Size Guide' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id, 'all')}
                className={`py-2 transition ${view === item.id ? 'text-[#F0CF6E] border-b border-[#D4AF37]' : 'hover:text-[#F0CF6E]'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <select
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-[#181818] border border-[#D4AF37]/40 rounded-lg px-2 py-1.5 text-xs font-bold text-[#F0CF6E]"
            >
              {Object.values(CURRENCIES).map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
            <button type="button" onClick={() => setCartOpen(true)} className="relative p-2 text-[#FAF8F4] hover:text-[#F0CF6E]">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#D4AF37] text-[#0A0A0A] text-[10px] font-extrabold flex items-center justify-center absolute -top-0.5 -right-0.5">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/80" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative z-10 w-72 bg-[#0A0A0A] border-r border-[#D4AF37]/30 h-full p-5 text-[#FAF8F4] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <BrandLogo size="sm" onClick={() => navigate('home')} />
              <button type="button" onClick={() => setMobileMenuOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'shop', label: 'Shop All' },
                { id: 'collection', label: 'Collections' },
                { id: 'lookbook', label: 'Lookbook' },
                { id: 'about', label: 'About VNTG™' },
                { id: 'size-guide', label: 'Size Guide' },
              ].map((l) => (
                <button key={l.id} type="button" onClick={() => navigate(l.id, 'all')} className="w-full text-left px-3 py-3 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-white/10">
                  {l.label}
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {view === 'home' && (
          <div>
            <section className="relative min-h-[78vh] bg-[#0A0A0A] flex items-center overflow-hidden">
              <div className="absolute inset-0">
                <SafeImage src={media.heroBanner} alt="VNTG Hero" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/55 to-transparent" />
              </div>
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
                <div className="max-w-xl space-y-5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0A]/80 border border-[#D4AF37]/60 text-[11px] font-bold uppercase tracking-widest text-[#F0CF6E]">
                    <Sparkles className="w-3.5 h-3.5" /> {BRAND_MOTTO}
                  </span>
                  <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-[#FAF8F4] leading-tight">
                    VINTAGE BUT <span className="text-[#F0CF6E]">NEXT GEN</span>
                  </h1>
                  <p className="text-base text-[#DDD7CA]">{BRAND_TAGLINE}</p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button type="button" onClick={() => navigate('shop', 'all')} className="px-7 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2">
                      Shop Collection <ArrowRight className="w-4 h-4" />
                    </button>
                    <button type="button" onClick={() => navigate('lookbook')} className="px-7 py-3.5 rounded-xl border border-[#D4AF37]/70 text-[#F0CF6E] text-xs font-bold uppercase tracking-wider">
                      Lookbook
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="mb-8">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B2C]">Six Pillars</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Collections</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {COLLECTIONS.map((col) => (
                  <div
                    key={col.id}
                    onClick={() => navigate('shop', col.id)}
                    className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#121212] cursor-pointer border border-[#E7E1D5] hover:border-[#D4AF37]"
                  >
                    <SafeImage src={media.collectionCovers && media.collectionCovers[col.id]} alt={col.name} className="group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="font-serif text-2xl font-semibold text-[#FAF8F4]">{col.name}</h3>
                      <p className="text-xs text-[#CFC9BC] mt-1 line-clamp-2">{col.tagline}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white border-y border-[#ECE6DA] py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B2C]">Signature Edit</p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Featured Pieces</h2>
                  </div>
                  <button type="button" onClick={() => navigate('shop', 'all')} className="text-xs font-bold uppercase tracking-wider text-[#9A7B2C] hover:underline">
                    View All →
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleProducts.filter((p) => p.featured).slice(0, 6).map((p) => (
                    <ProductCard key={p.id} product={p} onOpenProduct={openProduct} onQuickAdd={(prod) => { addToCart(prod); setCartOpen(true); }} />
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {(view === 'shop' || view === 'collection') && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#9A7B2C]">{BRAND_NAME}</p>
              <h1 className="font-serif text-4xl font-semibold">
                {activeCollection === 'all' ? 'Shop All' : (COLLECTION_MAP[activeCollection] && COLLECTION_MAP[activeCollection].name) || 'Shop'}
              </h1>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              <button type="button" onClick={() => setActiveCollection('all')} className={`px-4 py-2 rounded-full text-xs font-bold border whitespace-nowrap ${activeCollection === 'all' ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]' : 'bg-white border-[#E0D9CA]'}`}>
                All ({visibleProducts.length})
              </button>
              {COLLECTIONS.map((c) => (
                <button key={c.id} type="button" onClick={() => setActiveCollection(c.id)} className={`px-4 py-2 rounded-full text-xs font-bold border whitespace-nowrap ${activeCollection === c.id ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]' : 'bg-white border-[#E0D9CA]'}`}>
                  {c.name}
                </button>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8A8377] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search menswear..." className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#E0D9CA] text-sm" />
              </div>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-3 rounded-xl bg-white border border-[#E0D9CA] text-xs font-bold">
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredShopProducts.map((p) => (
                <ProductCard key={p.id} product={p} onOpenProduct={openProduct} onQuickAdd={(prod) => { addToCart(prod); setCartOpen(true); }} />
              ))}
            </div>
          </div>
        )}

        {view === 'product' && activeProduct && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <button type="button" onClick={() => navigate('shop', activeProduct.collection)} className="text-xs font-bold uppercase tracking-wider text-[#9A7B2C] inline-flex items-center gap-1.5 mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to Shop
            </button>
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-3">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#121212] border border-[#E7E1D5]">
                  <SafeImage src={activeProduct.images && activeProduct.images[detailImgIdx]} alt={activeProduct.name} />
                </div>
                <div className="flex gap-2.5 overflow-x-auto">
                  {(activeProduct.images || []).map((img, i) => (
                    <button key={i} type="button" onClick={() => setDetailImgIdx(i)} className={`w-20 h-24 rounded-xl overflow-hidden border-2 shrink-0 ${detailImgIdx === i ? 'border-[#D4AF37]' : 'border-transparent opacity-70'}`}>
                      <SafeImage src={img} alt={`${activeProduct.name} ${i + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#9A7B2C]">{activeProduct.collection}</p>
                  <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">{activeProduct.name}</h1>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-2xl font-bold">{formatPrice(activeProduct.priceNGN, currency)}</span>
                    <StockBadge status={activeProduct.status} />
                  </div>
                </div>
                <p className="text-sm text-[#4F4A40] leading-relaxed">{activeProduct.description}</p>
                <div>
                  <p className="text-xs font-bold uppercase mb-2">Select Size</p>
                  <div className="flex flex-wrap gap-2">
                    {(activeProduct.sizes || []).map((s) => (
                      <button key={s} type="button" onClick={() => setDetailSize(s)} className={`min-w-[48px] px-3.5 py-2.5 rounded-xl border text-xs font-bold ${detailSize === s ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]' : 'bg-white border-[#DCD5C7]'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={activeProduct.status === 'Sold Out'}
                  onClick={() => { addToCart(activeProduct, detailSize || (activeProduct.sizes && activeProduct.sizes[0]), 1); setCartOpen(true); }}
                  className="w-full py-4 rounded-xl bg-[#D4AF37] hover:bg-[#F0CF6E] text-[#0A0A0A] text-xs font-bold uppercase tracking-wider disabled:opacity-40"
                >
                  {activeProduct.status === 'Sold Out' ? 'Sold Out' : 'Add to Bag'}
                </button>
                <div className="bg-white border border-[#E7E1D5] rounded-2xl p-4 text-xs text-[#4F4A40] space-y-1.5">
                  <div className="flex justify-between"><strong>Fabric:</strong><span>{activeProduct.fabric}</span></div>
                  <div className="flex justify-between"><strong>Orders:</strong><span>WhatsApp Direct</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'lookbook' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
            <h1 className="font-serif text-4xl font-semibold">VNTG™ Lookbook</h1>
            <div className="aspect-[16/9] rounded-3xl overflow-hidden bg-[#121212]">
              <SafeImage src={media.lookbookBanner} alt="Lookbook Banner" />
            </div>
          </div>
        )}

        {view === 'about' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-[#121212]">
              <SafeImage src={media.aboutBanner} alt="About VNTG" />
            </div>
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#9A7B2C]">{BRAND_MOTTO}</p>
              <h1 className="font-serif text-4xl font-semibold">About {BRAND_NAME}</h1>
              <p className="text-sm sm:text-base text-[#4F4A40] leading-relaxed">
                VNTG™ is more than a clothing brand; it&apos;s a statement of identity, confidence, and timeless style. Built on the belief that fashion is a reflection of who you are, we bring together quality, elegance, and affordability to redefine men&apos;s fashion.
              </p>
              <p className="font-serif text-xl font-semibold text-[#9A7B2C]">{BRAND_TAGLINE}</p>
            </div>
          </div>
        )}

        {view === 'size-guide' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
            <h1 className="font-serif text-4xl font-semibold">Size Guide</h1>
            <div className="bg-white border border-[#E7E1D5] rounded-2xl overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#0A0A0A] text-[#F0CF6E] text-xs uppercase">
                  <tr>
                    <th className="p-4">Size</th>
                    <th className="p-4">Chest (in)</th>
                    <th className="p-4">Waist (in)</th>
                    <th className="p-4">Fit Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECE6DA]">
                  <tr><td className="p-4 font-bold">S</td><td className="p-4">36–38</td><td className="p-4">30</td><td className="p-4">Relaxed</td></tr>
                  <tr><td className="p-4 font-bold">M</td><td className="p-4">39–41</td><td className="p-4">32</td><td className="p-4">Boxy Standard</td></tr>
                  <tr><td className="p-4 font-bold">L</td><td className="p-4">42–44</td><td className="p-4">34</td><td className="p-4">Boxy Standard</td></tr>
                  <tr><td className="p-4 font-bold">XL</td><td className="p-4">45–47</td><td className="p-4">36</td><td className="p-4">Oversized</td></tr>
                  <tr><td className="p-4 font-bold">XXL</td><td className="p-4">48–50</td><td className="p-4">38</td><td className="p-4">Oversized</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] text-[#FAF8F4] border-t border-[#D4AF37]/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <BrandLogo size="sm" onClick={() => navigate('home')} />
          <div className="flex items-center gap-4 text-xs">
            <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#F0CF6E] hover:underline">
              <TikTokIcon className="w-4 h-4" /> {TIKTOK_HANDLE}
            </a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#CFC9BC] hover:text-[#F0CF6E]">
              {WHATSAPP_DISPLAY}
            </a>
          </div>
          <p onClick={handleFooterTap} className="text-xs text-[#8A8377] select-none cursor-default">
            © 2026 {BRAND_NAME} — {BRAND_SUBTITLE}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Toasts */}
      {toasts.length > 0 && (
        <div className="fixed bottom-5 right-5 z-[80] flex flex-col gap-2 max-w-xs w-full pointer-events-none">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`px-4 py-3 rounded-xl text-xs font-semibold shadow-2xl border ${
                t.type === 'error'
                  ? 'bg-red-950 border-red-400 text-red-100'
                  : t.type === 'info'
                  ? 'bg-[#181818] border-white/25 text-[#FAF8F4]'
                  : 'bg-[#0A0A0A] border-[#D4AF37] text-[#F0CF6E]'
              }`}
            >
              {t.message}
            </div>
          ))}
        </div>
      )}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <PinModal
        open={pinModalOpen}
        onClose={() => setPinModalOpen(false)}
        onUnlocked={() => {
          setAdminUnlocked(true);
          setPinModalOpen(false);
          setAdminOpen(true);
        }}
      />
      <AdminPortalDrawer
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        onLock={() => {
          setAdminUnlocked(false);
          setAdminOpen(false);
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <StoreErrorBoundary>
      <CatalogProvider>
        <StoreShell />
      </CatalogProvider>
    </StoreErrorBoundary>
  );
}
