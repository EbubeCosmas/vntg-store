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
  Search,
  X,
  Menu,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Plus,
  Minus,
  Trash2,
  Edit2,
  Upload,
  Image,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Shield,
  Settings,
  Cloud,
  CloudOff,
  RefreshCw,
  Download,
  Copy,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Filter,
  SlidersHorizontal,
  Star,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Layers,
  Grid,
  RotateCw,
  FlipHorizontal,
  Sparkles,
  Package,
  LogOut,
  Key,
  Info,
  Heart,
} from 'lucide-react';

/* ============================================================================
   1. BRAND CONFIGURATION, DEFAULT FIREBASE CONFIG & CONSTANTS
============================================================================ */
const BRAND_NAME = 'VNTG™';
const BRAND_SUBTITLE = 'Vintage But Next Gen';
const BRAND_MOTTO = 'Elegance, Fashion & Quality';
const BRAND_TAGLINE = 'Building a legacy through fashion.';
const BRAND_LOGO_URL = './IMG-20261224-WA0032.jpg';

const WHATSAPP_NUMBER = '2349137945462';
const WHATSAPP_DISPLAY = '+234 913 794 5462';
const TIKTOK_HANDLE = '@vntgluxury';
const TIKTOK_URL = 'https://' + 'www.tiktok.com/@vntgluxury?_r=1&_t=ZS-9CUe6Rq2UHW';

const DEFAULT_PIN = '849271';

// Pre-configured Firebase project credentials so ALL visitors automatically
// pull live products, prices, stock statuses, and uploaded photos from Cloud.
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAsgFg5dXL5J1RqSycDPYQpoj5HwrEi8iY",
  authDomain: "vntg-store.firebaseapp.com",
  projectId: "vntg-store",
  storageBucket: "vntg-store.firebasestorage.app",
  messagingSenderId: "505613351779",
  appId: "1:505613351779:web:cc167c5b107798bd9ef156",
  measurementId: "G-9KPGETDPNT",
};

const ABOUT_PARAGRAPHS = [
  "VNTG™ is more than a clothing brand; it's a statement of identity, confidence, and timeless style. Built on the belief that fashion is a reflection of who you are, we bring together quality, elegance, and affordability to redefine men's fashion.",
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
  CART: 'vntg_cart_v5',
  WISHLIST: 'vntg_wishlist_v5',
  CURRENCY: 'vntg_currency_v5',
  PIN: 'vntg_admin_pin_v6',
  LEGACY_PIN: 'vntg_admin_pin_v5',
  CLOUD: 'vntg_firebase_cfg_v5',
  FALLBACK_CATALOG: 'vntg_catalog_fallback_v5',
  FALLBACK_BANNERS: 'vntg_banners_fallback_v5',
};

const COLOR_SWATCHES = {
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
  { id: 'noir', label: 'VNTG Noir', values: { brightness: 96, contrast: 122, saturate: 0, sepia: 0, grayscale: 100 } },
  { id: 'warm-gold', label: 'Warm Gold', values: { brightness: 104, contrast: 108, saturate: 112, sepia: 18, grayscale: 0 } },
  { id: 'crisp', label: 'Crisp Contrast', values: { brightness: 106, contrast: 116, saturate: 106, sepia: 0, grayscale: 0 } },
];

/* ============================================================================
   2. VERIFIED MENSWEAR & PRODUCT-ONLY PHOTOGRAPHY
   Zero women models anywhere. All images can be replaced or edited in Admin.
============================================================================ */
const PHOTOS = {
  heroMan: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1800&q=85',
  aboutMan: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85',
  lookMan1: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=85',
  lookMan2: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1200&q=85',
  lookMan3: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85',
  lookMan4: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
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
  shoe1: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85',
  shoe2: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=85',
  shoe3: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=85',
  boot1: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=1200&q=85',
  boot2: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1200&q=85',
  loafer1: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1200&q=85',
  jacket1: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=85',
  jacket2: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=85',
  jacket3: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85',
};

const COLLECTIONS = [
  {
    id: 'baggy-jeans',
    name: 'Baggy Jeans',
    tagline: 'Heavyweight vintage-washed denim engineered with generous architectural drape.',
    sizes: ['30', '32', '34', '36', '38'],
    bannerKey: 'collection.baggy-jeans',
    defaultImage: PHOTOS.denim1,
  },
  {
    id: 'outerwear-polos',
    name: 'Outerwear Polos',
    tagline: 'Structured knit and suede-trim polos crafted to layer cleanly or stand alone.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bannerKey: 'collection.outerwear-polos',
    defaultImage: PHOTOS.polo1,
  },
  {
    id: 't-shirts',
    name: 'T-Shirts',
    tagline: 'Boxy heavyweight combed cotton tees with refined drape and subtle vintage washes.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bannerKey: 'collection.t-shirts',
    defaultImage: PHOTOS.teeBlack,
  },
  {
    id: 'wristwatches',
    name: 'Wristwatches',
    tagline: 'Brushed gold, skeleton mechanical, and matte obsidian statement timepieces.',
    sizes: ['40mm', '42mm', '44mm'],
    bannerKey: 'collection.wristwatches',
    defaultImage: PHOTOS.watchChrono,
  },
  {
    id: 'footwear',
    name: 'Footwear',
    tagline: 'Retro leather low-tops, suede Chelsea boots, and sculpted penny loafers.',
    sizes: ['40', '41', '42', '43', '44', '45'],
    bannerKey: 'collection.footwear',
    defaultImage: PHOTOS.shoe1,
  },
  {
    id: 'jackets',
    name: 'Jackets',
    tagline: 'Distressed leather bombers, gold-zip varsity silhouettes, and wool cropped cuts.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    bannerKey: 'collection.jackets',
    defaultImage: PHOTOS.jacket1,
  },
];

const COLLECTION_MAP = COLLECTIONS.reduce((acc, col) => {
  acc[col.id] = col;
  return acc;
}, {});

const DEFAULT_BANNERS = {
  'brand.logo': { label: 'Brand Logo (Header & Footer)', url: BRAND_LOGO_URL, edits: { ...DEFAULT_EDIT, focalY: 50 } },
  'hero.main': { label: 'Home Hero Banner (Menswear)', url: PHOTOS.heroMan, edits: { ...DEFAULT_EDIT, focalY: 18 } },
  'about.editorial': { label: 'About VNTG™ Editorial Portrait', url: PHOTOS.aboutMan, edits: { ...DEFAULT_EDIT, focalY: 20 } },
  'lookbook.one': { label: 'Lookbook 1 — Tailored Street', url: PHOTOS.lookMan1, edits: { ...DEFAULT_EDIT, focalY: 20 } },
  'lookbook.two': { label: 'Lookbook 2 — Leather & Gold', url: PHOTOS.jacket1, edits: { ...DEFAULT_EDIT, focalY: 30 } },
  'lookbook.three': { label: 'Lookbook 3 — Legacy Timepiece', url: PHOTOS.watchChrono, edits: { ...DEFAULT_EDIT, focalY: 50 } },
  'collection.baggy-jeans': { label: 'Collection Cover — Baggy Jeans', url: PHOTOS.denim1, edits: { ...DEFAULT_EDIT } },
  'collection.outerwear-polos': { label: 'Collection Cover — Outerwear Polos', url: PHOTOS.polo1, edits: { ...DEFAULT_EDIT } },
  'collection.t-shirts': { label: 'Collection Cover — T-Shirts', url: PHOTOS.teeBlack, edits: { ...DEFAULT_EDIT } },
  'collection.wristwatches': { label: 'Collection Cover — Wristwatches', url: PHOTOS.watchChrono, edits: { ...DEFAULT_EDIT } },
  'collection.footwear': { label: 'Collection Cover — Footwear', url: PHOTOS.shoe1, edits: { ...DEFAULT_EDIT } },
  'collection.jackets': { label: 'Collection Cover — Jackets', url: PHOTOS.jacket1, edits: { ...DEFAULT_EDIT } },
};

const clampNum = (value, min, max, fallback) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
};

const normalizeEdits = (edits = null) => {
  const merged = { ...DEFAULT_EDIT, ...(edits || {}) };
  return {
    focalX: clampNum(merged.focalX, 0, 100, DEFAULT_EDIT.focalX),
    focalY: clampNum(merged.focalY, 0, 100, DEFAULT_EDIT.focalY),
    zoom: clampNum(merged.zoom, 1, 2.5, DEFAULT_EDIT.zoom),
    rotate: (((Number(merged.rotate) || 0) % 360) + 360) % 360,
    flipX: Boolean(merged.flipX),
    brightness: clampNum(merged.brightness, 40, 160, DEFAULT_EDIT.brightness),
    contrast: clampNum(merged.contrast, 40, 160, DEFAULT_EDIT.contrast),
    saturate: clampNum(merged.saturate, 0, 200, DEFAULT_EDIT.saturate),
    sepia: clampNum(merged.sepia, 0, 100, DEFAULT_EDIT.sepia),
    grayscale: clampNum(merged.grayscale, 0, 100, DEFAULT_EDIT.grayscale),
    preset: typeof merged.preset === 'string' ? merged.preset : 'original',
  };
};

const normalizeProductEdits = (list) =>
  Array.isArray(list)
    ? list.map((p) => ({
        ...p,
        images: Array.isArray(p.images)
          ? p.images.map((im) => ({ ...im, edits: normalizeEdits(im && im.edits) }))
          : [],
      }))
    : [];

const normalizeBannerEdits = (map) => {
  const merged = { ...DEFAULT_BANNERS, ...(map && typeof map === 'object' ? map : {}) };
  const out = {};
  Object.keys(merged).forEach((k) => {
    const entry = merged[k] || DEFAULT_BANNERS[k] || { label: k, url: '' };
    out[k] = {
      ...entry,
      edits: normalizeEdits(entry.edits),
    };
  });
  return out;
};

const mkImg = (url, edits = null) => ({
  url,
  edits: normalizeEdits(edits),
});

const mkColors = (names) =>
  names.map((name) => ({ name, hex: COLOR_SWATCHES[name] || '#333333' }));

const DEFAULT_PRODUCTS = [
  /* Baggy Jeans (3) */
  {
    id: 'bj-01',
    name: 'Obsidian Raw Baggy Jeans',
    collection: 'baggy-jeans',
    priceNgn: 65000,
    badge: 'Best Seller',
    featured: true,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Cut from crisp 14.5oz obsidian denim with antique-gold hardware and an effortless wide stack over boots or low-top sneakers.',
    fabric: '14.5oz Raw Selvedge Cotton Denim',
    fitNote: 'Wide Baggy · Mid-to-Low Rise',
    rating: 4.9,
    colors: mkColors(['Black', 'Charcoal', 'Indigo']),
    sizes: ['30', '32', '34', '36', '38'],
    images: [mkImg(PHOTOS.denim1), mkImg(PHOTOS.denim2), mkImg(PHOTOS.denim3)],
  },
  {
    id: 'bj-02',
    name: 'Vintage Washed Wide-Leg Denim',
    collection: 'baggy-jeans',
    priceNgn: 72000,
    badge: 'New Drop',
    featured: false,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Hand-finished enzyme wash delivering authentic archival fades without sacrificing heavyweight structure.',
    fabric: '13.8oz Stone-Washed Twill',
    fitNote: 'Relaxed Wide Leg',
    rating: 4.8,
    colors: mkColors(['Indigo', 'Stone', 'Charcoal']),
    sizes: ['30', '32', '34', '36', '38'],
    images: [mkImg(PHOTOS.denim2), mkImg(PHOTOS.denim3), mkImg(PHOTOS.denim1)],
  },
  {
    id: 'bj-03',
    name: 'Heritage Indigo Loose-Fit Jeans',
    collection: 'baggy-jeans',
    priceNgn: 58000,
    badge: 'Essential',
    featured: false,
    stockStatus: 'low_stock',
    hidden: false,
    description: 'Everyday luxury denim rooted in 90s silhouettes and refined for the next generation.',
    fabric: '14oz Rigid Cotton Denim',
    fitNote: 'Classic Loose Straight',
    rating: 4.7,
    colors: mkColors(['Indigo', 'Navy', 'Black']),
    sizes: ['30', '32', '34', '36', '38'],
    images: [mkImg(PHOTOS.denim3), mkImg(PHOTOS.denim1), mkImg(PHOTOS.denim2)],
  },

  /* Outerwear Polos (3) */
  {
    id: 'op-01',
    name: 'Heavy Knit Zip Outerwear Polo',
    collection: 'outerwear-polos',
    priceNgn: 58000,
    badge: 'Signature',
    featured: true,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'A refined hybrid between a luxury knit polo and lightweight overshirt finished with a brushed-gold half-zip.',
    fabric: '420gsm Interlock Cotton Knit',
    fitNote: 'Structured Boxy Fit',
    rating: 4.9,
    colors: mkColors(['Black', 'Ivory', 'Olive']),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [mkImg(PHOTOS.polo1), mkImg(PHOTOS.polo2), mkImg(PHOTOS.aboutMan)],
  },
  {
    id: 'op-02',
    name: 'Suede-Trim Quarter-Zip Polo',
    collection: 'outerwear-polos',
    priceNgn: 66000,
    badge: 'Limited',
    featured: false,
    stockStatus: 'low_stock',
    hidden: false,
    description: 'Elevated evening polo detailed with tonal suede placket accents and antique gold zipper pull.',
    fabric: 'Heavy Piqué Cotton · Micro-Suede Trim',
    fitNote: 'Tailored Relaxed',
    rating: 4.9,
    colors: mkColors(['Espresso', 'Black', 'Navy']),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [mkImg(PHOTOS.polo2), mkImg(PHOTOS.polo3), mkImg(PHOTOS.lookMan3)],
  },
  {
    id: 'op-03',
    name: 'Textured Cream Long-Sleeve Polo',
    collection: 'outerwear-polos',
    priceNgn: 49000,
    badge: 'Editorial',
    featured: false,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Breathable tactile knit built for effortless monochrome dressing with an open Johnny collar.',
    fabric: '360gsm Waffle-Stitch Cotton',
    fitNote: 'Relaxed Dropped Shoulder',
    rating: 4.8,
    colors: mkColors(['Cream', 'Ivory', 'Charcoal']),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [mkImg(PHOTOS.polo3), mkImg(PHOTOS.polo1), mkImg(PHOTOS.lookMan4)],
  },

  /* T-Shirts (3) */
  {
    id: 'ts-01',
    name: 'Boxy Heavyweight Obsidian Tee',
    collection: 't-shirts',
    priceNgn: 32000,
    badge: 'Best Seller',
    featured: true,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Dense 310gsm organic jersey holds its architectural shoulder line wash after wash with a thick ribbed neckline.',
    fabric: '310gsm Combed Organic Cotton',
    fitNote: 'Boxy Drop Shoulder',
    rating: 4.9,
    colors: mkColors(['Black', 'Ivory', 'Charcoal']),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [mkImg(PHOTOS.teeBlack), mkImg(PHOTOS.teeWhite), mkImg(PHOTOS.heroMan)],
  },
  {
    id: 'ts-02',
    name: 'Vintage Acid-Wash Graphic Tee',
    collection: 't-shirts',
    priceNgn: 38000,
    badge: 'New Drop',
    featured: false,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Softly faded charcoal jersey treated for a lived-in archival drape that pairs directly with wide-leg denim.',
    fabric: '290gsm Pigment-Dyed Cotton',
    fitNote: 'Oversized Vintage',
    rating: 4.8,
    colors: mkColors(['Charcoal', 'Black', 'Stone']),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [mkImg(PHOTOS.teeWash), mkImg(PHOTOS.teeBlack), mkImg(PHOTOS.lookMan1)],
  },
  {
    id: 'ts-03',
    name: 'Gold-Emblem Minimalist Tee',
    collection: 't-shirts',
    priceNgn: 29500,
    badge: 'Essential',
    featured: false,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Quiet confidence in pure mercerized cotton finished with a subtle metallic-gold VNTG™ chest emblem.',
    fabric: '280gsm Mercerized Cotton',
    fitNote: 'Clean Boxy Fit',
    rating: 4.8,
    colors: mkColors(['Ivory', 'Black', 'Gold']),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [mkImg(PHOTOS.teeWhite), mkImg(PHOTOS.teeWash), mkImg(PHOTOS.lookMan2)],
  },

  /* Wristwatches (3) */
  {
    id: 'ww-01',
    name: 'Sovereign Gold & Black Skeleton Watch',
    collection: 'wristwatches',
    priceNgn: 165000,
    badge: 'Luxury Icon',
    featured: true,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Exposed mechanical skeleton dial framed in brushed 18k-gold-tone bezel and matte obsidian steel case.',
    fabric: '316L PVD Gold Steel · Sapphire Glass',
    fitNote: 'Automatic Mechanical · 5 ATM',
    rating: 5.0,
    colors: mkColors(['Gold', 'Black', 'Silver']),
    sizes: ['40mm', '42mm', '44mm'],
    images: [mkImg(PHOTOS.watchChrono), mkImg(PHOTOS.watchGold), mkImg(PHOTOS.watchNoir)],
  },
  {
    id: 'ww-02',
    name: 'Brushed Gold Heritage Chronograph',
    collection: 'wristwatches',
    priceNgn: 138000,
    badge: 'Limited',
    featured: false,
    stockStatus: 'low_stock',
    hidden: false,
    description: 'Classic triple-subdial silhouette with luminous gold baton indices and quick-release stitched strap.',
    fabric: 'Brushed Stainless Steel · Leather Strap',
    fitNote: 'Quartz Chronograph · 5 ATM',
    rating: 4.9,
    colors: mkColors(['Gold', 'Espresso', 'Black']),
    sizes: ['40mm', '42mm', '44mm'],
    images: [mkImg(PHOTOS.watchGold), mkImg(PHOTOS.watchNoir), mkImg(PHOTOS.watchChrono)],
  },
  {
    id: 'ww-03',
    name: 'Matte Noir Minimalist Timepiece',
    collection: 'wristwatches',
    priceNgn: 78000,
    badge: 'Everyday Luxe',
    featured: false,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Stealthy matte dial accented with crisp metallic gold hands in a refined ultra-slim case.',
    fabric: 'Matte Alloy Case · Mineral Crystal',
    fitNote: 'Slim 8.2mm Profile',
    rating: 4.8,
    colors: mkColors(['Black', 'Silver', 'Gold']),
    sizes: ['40mm', '42mm', '44mm'],
    images: [mkImg(PHOTOS.watchNoir), mkImg(PHOTOS.watchChrono), mkImg(PHOTOS.watchGold)],
  },

  /* Footwear (3) */
  {
    id: 'fw-01',
    name: 'Retro Leather Low-Top Sneakers',
    collection: 'footwear',
    priceNgn: 92000,
    badge: 'Best Seller',
    featured: true,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Clean heritage court proportions upgraded with supple leather lining and stitched tonal cupsole.',
    fabric: 'Full-Grain Calfskin · Cupsole',
    fitNote: 'True to Size',
    rating: 4.9,
    colors: mkColors(['Ivory', 'Black', 'Stone']),
    sizes: ['40', '41', '42', '43', '44', '45'],
    images: [mkImg(PHOTOS.shoe1), mkImg(PHOTOS.shoe2), mkImg(PHOTOS.shoe3)],
  },
  {
    id: 'fw-02',
    name: 'Espresso Suede Chelsea Boots',
    collection: 'footwear',
    priceNgn: 118000,
    badge: 'Signature',
    featured: false,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Sculpted silhouette designed to peek crisply beneath baggy denim or tailored wool trousers.',
    fabric: 'Water-Resistant Leather · Stacked Sole',
    fitNote: 'Sleek Almond Toe',
    rating: 4.9,
    colors: mkColors(['Espresso', 'Black', 'Stone']),
    sizes: ['40', '41', '42', '43', '44', '45'],
    images: [mkImg(PHOTOS.boot1), mkImg(PHOTOS.boot2), mkImg(PHOTOS.loafer1)],
  },
  {
    id: 'fw-03',
    name: 'Classic Noir Penny Loafers',
    collection: 'footwear',
    priceNgn: 86000,
    badge: 'Heritage',
    featured: false,
    stockStatus: 'sold_out',
    hidden: false,
    description: 'Timeless hand-finished dress loafers bridging vintage tailoring and next-gen street styling.',
    fabric: 'Polished Box Leather · Blake Stitched',
    fitNote: 'Rounded Apron Toe',
    rating: 4.8,
    colors: mkColors(['Black', 'Espresso', 'Burgundy']),
    sizes: ['40', '41', '42', '43', '44', '45'],
    images: [mkImg(PHOTOS.loafer1), mkImg(PHOTOS.boot1), mkImg(PHOTOS.shoe1)],
  },

  /* Jackets (3) */
  {
    id: 'jk-01',
    name: 'Vintage Distressed Leather Bomber',
    collection: 'jackets',
    priceNgn: 142000,
    badge: 'Flagship Drop',
    featured: true,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Our undisputed centerpiece jacket in softly pebbled leather accented with brushed antique-gold zippers.',
    fabric: 'Heavyweight Full-Grain Leather',
    fitNote: 'Cropped Boxy Bomber',
    rating: 5.0,
    colors: mkColors(['Black', 'Espresso', 'Olive']),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [mkImg(PHOTOS.jacket1), mkImg(PHOTOS.jacket2), mkImg(PHOTOS.lookMan1)],
  },
  {
    id: 'jk-02',
    name: 'Obsidian Gold-Zip Varsity Jacket',
    collection: 'jackets',
    priceNgn: 112000,
    badge: 'Limited',
    featured: false,
    stockStatus: 'low_stock',
    hidden: false,
    description: 'Next-gen collegiate tailoring reimagined in monochrome obsidian with metallic-gold hardware.',
    fabric: 'Heavy Cotton-Wool Twill',
    fitNote: 'Relaxed Varsity Cut',
    rating: 4.9,
    colors: mkColors(['Black', 'Navy', 'Charcoal']),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [mkImg(PHOTOS.jacket2), mkImg(PHOTOS.jacket3), mkImg(PHOTOS.heroMan)],
  },
  {
    id: 'jk-03',
    name: 'Structured Wool Cropped Jacket',
    collection: 'jackets',
    priceNgn: 98000,
    badge: 'Editorial',
    featured: false,
    stockStatus: 'in_stock',
    hidden: false,
    description: 'Minimalist boxy jacket with concealed placket and clean collar built to frame wide-leg jeans.',
    fabric: '540gsm Brushed Wool-Blend Melton',
    fitNote: 'Cropped Architectural',
    rating: 4.8,
    colors: mkColors(['Charcoal', 'Black', 'Stone']),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [mkImg(PHOTOS.jacket3), mkImg(PHOTOS.aboutMan), mkImg(PHOTOS.lookMan3)],
  },
];

/* ============================================================================
   3. SINGLETON PURE HELPERS (formatPrice, buildCssFilter, WhatsApp, Storage)
============================================================================ */
function formatPrice(amountNgn, currency) {
  const cur = CURRENCIES[currency] || CURRENCIES.NGN;
  const converted = (Number(amountNgn) || 0) * cur.rate;
  if (cur.code === 'NGN') {
    return `${cur.symbol}${Math.round(converted).toLocaleString('en-NG')}`;
  }
  return `${cur.symbol}${converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function buildCssFilter(edits) {
  const e = normalizeEdits(edits);
  const parts = [
    `brightness(${e.brightness}%)`,
    `contrast(${e.contrast}%)`,
    `saturate(${e.saturate}%)`,
    `sepia(${e.sepia}%)`,
    `grayscale(${e.grayscale}%)`,
  ];
  return parts.join(' ');
}

function buildImageTransform(edits) {
  const e = normalizeEdits(edits);
  const scaleX = e.flipX ? -e.zoom : e.zoom;
  const scaleY = e.zoom;
  return `scale(${scaleX}, ${scaleY}) rotate(${e.rotate}deg)`;
}

const buildWhatsAppUrl = (text = '') =>
  'https://' + 'wa.me/' + WHATSAPP_NUMBER + (text ? '?text=' + encodeURIComponent(text) : '');

const safeOpenUrl = (url) => {
  try {
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  } catch (e) {
    return false;
  }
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

const buildOrderMessage = ({ items, customer, totalFormatted, currencyCode }) => {
  const lines = [`Hello ${BRAND_NAME}! I would like to place an order:`, ''];
  if (customer && (customer.fullName || customer.phone || customer.city || customer.address)) {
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
    const sub = formatPrice(item.priceNgn * item.qty, currencyCode);
    lines.push(`${idx + 1}. ${item.name} (${item.collectionName})`);
    lines.push(`   Size: ${item.size} | Color: ${item.color} | Qty: ${item.qty} | Unit: ${unit} | Subtotal: ${sub}`);
  });
  lines.push('');
  lines.push(`*Order Total:* ${totalFormatted} (${currencyCode})`);
  lines.push('');
  lines.push('Please confirm availability and delivery fee. Thank you!');
  return lines.join('\n');
};

/* ============================================================================
   4. INDEXEDDB v2 LOCAL PERSISTENCE & IMAGE COMPRESSION
============================================================================ */
const IDB_NAME = 'vntg_store_idb_v2';
const IDB_STORE = 'kv';

const openIdb = () =>
  new Promise((resolve) => {
    try {
      if (typeof window === 'undefined' || !window.indexedDB) {
        resolve(null);
        return;
      }
      const req = window.indexedDB.open(IDB_NAME, 2);
      req.onupgradeneeded = () => {
        try {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        } catch (e) {
          // Ignore upgrade error
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });

const localStoreDb = {
  async get(key) {
    try {
      const db = await openIdb();
      if (!db) return null;
      return await new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readonly');
          const req = tx.objectStore(IDB_STORE).get(key);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });
    } catch (e) {
      return null;
    }
  },
  async set(key, value) {
    try {
      const db = await openIdb();
      if (!db) return false;
      return await new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(value, key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (e) {
          resolve(false);
        }
      });
    } catch (e) {
      return false;
    }
  },
  async clear() {
    safeStorage.remove(STORAGE_KEYS.FALLBACK_CATALOG);
    safeStorage.remove(STORAGE_KEYS.FALLBACK_BANNERS);
    try {
      const db = await openIdb();
      if (!db) return true;
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).clear();
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (e) {
          resolve(false);
        }
      });
      return true;
    } catch (e) {
      return false;
    }
  },
};

const compressImageFile = (file, maxDim = 1200, quality = 0.82) =>
  new Promise((resolve, reject) => {
    try {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read the selected image file.'));
      reader.onload = () => {
        const img = new window.Image();
        img.onerror = () => reject(new Error('Could not decode the selected image.'));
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
            const dataUrl = canvas.toDataURL('image/jpeg', quality);
            canvas.toBlob(
              (blob) => {
                resolve({ blob: blob || null, dataUrl });
              },
              'image/jpeg',
              quality
            );
          } catch (err) {
            reject(err);
          }
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    } catch (e) {
      reject(e);
    }
  });

/* ============================================================================
   5. SINGLETON FIREBASE REST APIs (NO EXTERNAL SDKs REQUIRED)
============================================================================ */
const firebaseStorageRest = {
  async uploadBlob(blob, filename, config) {
    const bucket = String((config && config.storageBucket) || '').trim();
    if (!bucket) {
      throw new Error('Missing Storage Bucket. Check Firebase Storage Rules or Bucket Name.');
    }
    const cleanBase =
      String(filename || 'photo')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 32) || 'photo';
    const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${cleanBase}.jpg`;
    const objectPath = `vntg_media/${uniqueName}`;
    const apiKeyParam =
      config && config.apiKey ? `&key=${encodeURIComponent(config.apiKey.trim())}` : '';
    const uploadUrl =
      'https://' +
      'firebasestorage.googleapis.com/v0/b/' +
      encodeURIComponent(bucket) +
      '/o?uploadType=media&name=' +
      encodeURIComponent(objectPath) +
      apiKeyParam;

    const res = await fetch(uploadUrl, {
      method: 'POST',
      headers: { 'Content-Type': (blob && blob.type) || 'image/jpeg' },
      body: blob,
    });
    if (!res.ok) {
      if (res.status === 403) {
        throw new Error('Permission denied (HTTP 403) — check Firebase Storage Security Rules.');
      }
      if (res.status === 404) {
        throw new Error('Storage bucket not initialized yet (HTTP 404) — enable Storage in Firebase Console.');
      }
      throw new Error(
        `Storage upload failed (HTTP ${res.status}). Check Firebase Storage Rules or Bucket Name.`
      );
    }
    const data = await res.json();
    const token = data && data.downloadTokens ? String(data.downloadTokens).split(',')[0] : '';
    const encodedName = encodeURIComponent((data && data.name) || objectPath);
    const outBucket = encodeURIComponent((data && data.bucket) || bucket);
    return (
      'https://' +
      'firebasestorage.googleapis.com/v0/b/' +
      outBucket +
      '/o/' +
      encodedName +
      '?alt=media' +
      (token ? `&token=${encodeURIComponent(token)}` : '')
    );
  },
};

const firestoreRest = {
  buildUrl(config) {
    const projectId = encodeURIComponent(String((config && config.projectId) || '').trim());
    const keyPart =
      config && config.apiKey ? `?key=${encodeURIComponent(config.apiKey.trim())}` : '';
    return (
      'https://' +
      'firestore.googleapis.com/v1/projects/' +
      projectId +
      '/databases/(default)/documents/vntg_store/catalog' +
      keyPart
    );
  },
  async saveCatalog(data, config) {
    if (!config || !String(config.projectId || '').trim()) {
      throw new Error('Missing Firebase Project ID.');
    }
    const payloadString = JSON.stringify(data);
    // Keep Firestore document safely under the 1 MiB limit
    if (payloadString.length > 900 * 1024) {
      throw new Error(
        'Catalog payload exceeds 900 KB. Upload photos to Firebase Storage instead of storing raw base64 images.'
      );
    }
    const url = this.buildUrl(config);
    const body = {
      fields: {
        payload: { stringValue: payloadString },
        updatedAt: { timestampValue: new Date().toISOString() },
        version: { integerValue: '1' },
      },
    };
    const res = await fetch(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      let detail = '';
      try {
        const errJson = await res.json();
        detail = (errJson && errJson.error && errJson.error.message) || '';
      } catch (e) {
        // Ignore parse error
      }
      throw new Error(
        `Firestore save failed (HTTP ${res.status})${detail ? `: ${detail}` : '. Check Firestore Rules or Project ID.'}`
      );
    }
    return true;
  },
  async loadCatalog(config) {
    if (!config || !String(config.projectId || '').trim()) return null;
    const url = this.buildUrl(config);
    const res = await fetch(url);
    if (res.status === 404) return null;
    if (!res.ok) {
      let detail = '';
      try {
        const errJson = await res.json();
        detail = (errJson && errJson.error && errJson.error.message) || '';
      } catch (e) {
        // Ignore parse error
      }
      throw new Error(
        `Firestore load failed (HTTP ${res.status})${detail ? `: ${detail}` : '. Check Firestore Rules or Project ID.'}`
      );
    }
    const json = await res.json();
    const raw =
      (json && json.fields && json.fields.payload && json.fields.payload.stringValue) ||
      (json && json.fields && json.fields.catalogJson && json.fields.catalogJson.stringValue);
    return raw ? JSON.parse(raw) : null;
  },
};

const isCloudReady = (cfg) => Boolean(cfg && String(cfg.projectId || '').trim());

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
  componentDidCatch(error) {
    if (typeof console !== 'undefined' && console.error) {
      console.error('VNTGStore ErrorBoundary:', error);
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0A0A] text-[#FAF8F4] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#121212] border border-[#D4AF37]/40 rounded-2xl p-8 text-center space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              {BRAND_NAME} Recovery
            </p>
            <h1 className="text-2xl font-semibold">Display Interrupted</h1>
            <p className="text-sm text-[#C8C2B6]">{this.state.message}</p>
            <button
              type="button"
              onClick={async () => {
                await localStoreDb.clear();
                window.location.reload();
              }}
              className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0A0A]"
              style={{
                background: 'linear-gradient(135deg, #BF953F 0%, #FCF6BA 35%, #D4AF37 65%, #AA771C 100%)',
              }}
            >
              Reset Store View
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ============================================================================
   7. STORE CONTEXT (Cart, Wishlist, Currency, Toasts)
============================================================================ */
const StoreContext = createContext(null);
const useStore = () => useContext(StoreContext);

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
    }, 3600);
  }, []);

  const addToCart = useCallback(
    (product, size, colorName, qty = 1) => {
      if (!product || product.stockStatus === 'sold_out') {
        addToast('This item is currently sold out.', 'error');
        return;
      }
      const chosenSize = size || product.sizes[0] || 'OS';
      const chosenColor = colorName || (product.colors[0] && product.colors[0].name) || 'Black';
      const colName = (COLLECTION_MAP[product.collection] && COLLECTION_MAP[product.collection].name) || product.collection;
      const key = `${product.id}__${chosenSize}__${chosenColor}`;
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
            collectionName: colName,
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
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (id, name = 'item') => {
      setWishlist((prev) => {
        const has = prev.includes(id);
        addToast(has ? `Removed ${name} from saved.` : `Saved ${name}.`, has ? 'muted' : 'gold');
        return has ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [addToast]
  );

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const cartTotalNgn = useMemo(() => cart.reduce((s, i) => s + i.priceNgn * i.qty, 0), [cart]);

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
    [cart, wishlist, currency, toasts, addToast, addToCart, updateCartQty, removeFromCart, clearCart, toggleWishlist, cartCount, cartTotalNgn]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

/* ============================================================================
   8. CATALOG & CLOUD CMS CONTEXT (IndexedDB + Firebase REST)
============================================================================ */
const CatalogContext = createContext(null);
const useCatalog = () => useContext(CatalogContext);

const CatalogProvider = ({ children }) => {
  const { addToast } = useStore();
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [banners, setBanners] = useState(DEFAULT_BANNERS);
  const [cloudConfig, setCloudConfig] = useState(() => {
    const saved = safeStorage.get(STORAGE_KEYS.CLOUD, null);
    if (saved && saved.projectId) return saved;
    return { ...DEFAULT_FIREBASE_CONFIG };
  });
  const [cloudStatus, setCloudStatus] = useState('local'); // local | syncing | connected | error
  const [adminPin, setAdminPin] = useState(() => {
    safeStorage.remove(STORAGE_KEYS.LEGACY_PIN);
    const stored = String(safeStorage.get(STORAGE_KEYS.PIN, '') || '').trim();
    if (!stored || stored === '2026') return DEFAULT_PIN;
    return stored;
  });
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [editorTarget, setEditorTarget] = useState(null);

  const productsRef = useRef(products);
  const bannersRef = useRef(banners);
  useEffect(() => { productsRef.current = products; }, [products]);
  useEffect(() => { bannersRef.current = banners; }, [banners]);

  // Hydrate from IndexedDB (falling back to localStorage), then live Firestore pull if configured
  useEffect(() => {
    let active = true;
    const hydrate = async () => {
      let localCatalog = await localStoreDb.get('catalog');
      let localBanners = await localStoreDb.get('banners');
      if (!Array.isArray(localCatalog) || localCatalog.length === 0) {
        localCatalog = safeStorage.get(STORAGE_KEYS.FALLBACK_CATALOG, null);
      }
      if (!localBanners || typeof localBanners !== 'object') {
        localBanners = safeStorage.get(STORAGE_KEYS.FALLBACK_BANNERS, null);
      }
      if (active && Array.isArray(localCatalog) && localCatalog.length > 0) {
        setProducts(normalizeProductEdits(localCatalog));
      }
      if (active && localBanners && typeof localBanners === 'object') {
        setBanners(normalizeBannerEdits(localBanners));
      }
      if (isCloudReady(cloudConfig)) {
        if (active) setCloudStatus('syncing');
        try {
          const remote = await firestoreRest.loadCatalog(cloudConfig);
          if (active && remote) {
            if (Array.isArray(remote.products) && remote.products.length > 0) {
              const normalized = normalizeProductEdits(remote.products);
              setProducts(normalized);
              await localStoreDb.set('catalog', normalized);
              safeStorage.set(STORAGE_KEYS.FALLBACK_CATALOG, normalized);
            }
            if (remote.banners && typeof remote.banners === 'object') {
              const merged = normalizeBannerEdits(remote.banners);
              setBanners(merged);
              await localStoreDb.set('banners', merged);
              safeStorage.set(STORAGE_KEYS.FALLBACK_BANNERS, merged);
            }
          }
          if (active) setCloudStatus('connected');
        } catch (e) {
          if (active) setCloudStatus('error');
        }
      }
    };
    hydrate();
    return () => {
      active = false;
    };
  }, [cloudConfig]);

  const persistState = useCallback(
    async (nextProducts, nextBanners, successMessage = '') => {
      const normalizedProducts = normalizeProductEdits(nextProducts);
      const normalizedBanners = normalizeBannerEdits(nextBanners);
      productsRef.current = normalizedProducts;
      bannersRef.current = normalizedBanners;
      setProducts(normalizedProducts);
      setBanners(normalizedBanners);
      await localStoreDb.set('catalog', normalizedProducts);
      await localStoreDb.set('banners', normalizedBanners);
      safeStorage.set(STORAGE_KEYS.FALLBACK_CATALOG, normalizedProducts);
      safeStorage.set(STORAGE_KEYS.FALLBACK_BANNERS, normalizedBanners);

      if (isCloudReady(cloudConfig)) {
        setCloudStatus('syncing');
        try {
          await firestoreRest.saveCatalog({ products: normalizedProducts, banners: normalizedBanners }, cloudConfig);
          setCloudStatus('connected');
          if (successMessage) addToast(`${successMessage} (Synced to Cloud)`);
        } catch (err) {
          setCloudStatus('error');
          addToast(err.message || 'Saved locally, but cloud sync failed.', 'error');
        }
      } else if (successMessage) {
        addToast(successMessage);
      }
    },
    [cloudConfig, addToast]
  );

  const uploadImage = useCallback(
    async (file) => {
      const { blob, dataUrl } = await compressImageFile(file, 1400, 0.82);
      if (isCloudReady(cloudConfig) && String(cloudConfig.storageBucket || '').trim() && blob) {
        try {
          const publicUrl = await firebaseStorageRest.uploadBlob(blob, file.name, cloudConfig);
          return { url: publicUrl, source: 'cloud' };
        } catch (err) {
          addToast(err.message || 'Cloud upload failed; saved locally for preview.', 'error');
          return { url: dataUrl, source: 'local', error: err.message };
        }
      }
      return { url: dataUrl, source: 'local' };
    },
    [cloudConfig, addToast]
  );

  const saveBanner = useCallback(
    async (bannerKey, url, edits) => {
      const latestBanners = bannersRef.current;
      const latestProducts = productsRef.current;
      const current = latestBanners[bannerKey] || DEFAULT_BANNERS[bannerKey] || { label: bannerKey };
      const nextBanners = {
        ...latestBanners,
        [bannerKey]: { ...current, url, edits: normalizeEdits(edits) },
      };
      await persistState(latestProducts, nextBanners, 'Banner updated!');
    },
    [persistState]
  );

  const upsertProduct = useCallback(
    async (productData) => {
      const latestProducts = productsRef.current;
      const latestBanners = bannersRef.current;
      const exists = latestProducts.some((p) => p.id === productData.id);
      const nextProducts = exists
        ? latestProducts.map((p) => (p.id === productData.id ? productData : p))
        : [productData, ...latestProducts];
      await persistState(nextProducts, latestBanners, exists ? 'Product updated!' : 'Product added!');
    },
    [persistState]
  );

  const deleteProduct = useCallback(
    async (productId) => {
      const latestProducts = productsRef.current;
      const latestBanners = bannersRef.current;
      const nextProducts = latestProducts.filter((p) => p.id !== productId);
      await persistState(nextProducts, latestBanners, 'Product removed.');
    },
    [persistState]
  );

  const updateProductField = useCallback(
    async (productId, patch, toastText = 'Updated!') => {
      const latestProducts = productsRef.current;
      const latestBanners = bannersRef.current;
      const nextProducts = latestProducts.map((p) => (p.id === productId ? { ...p, ...patch } : p));
      await persistState(nextProducts, latestBanners, toastText);
    },
    [persistState]
  );

  const saveCloudConfig = useCallback((cfg) => {
    const clean = {
      apiKey: String(cfg.apiKey || '').trim(),
      authDomain: String(cfg.authDomain || '').trim(),
      projectId: String(cfg.projectId || '').trim(),
      storageBucket: String(cfg.storageBucket || '').trim(),
      appId: String(cfg.appId || '').trim(),
    };
    setCloudConfig(clean);
    safeStorage.set(STORAGE_KEYS.CLOUD, clean);
    return clean;
  }, []);

  const testAndSyncCloud = useCallback(
    async (cfgOverride = null) => {
      const cfg = saveCloudConfig(cfgOverride || cloudConfig);
      if (!isCloudReady(cfg)) {
        setCloudStatus('local');
        return { ok: false, message: 'Enter your Firebase Project ID to connect.' };
      }
      setCloudStatus('syncing');
      try {
        const remote = await firestoreRest.loadCatalog(cfg);
        if (remote && Array.isArray(remote.products) && remote.products.length > 0) {
          const normalized = normalizeProductEdits(remote.products);
          const mergedBanners = normalizeBannerEdits(remote.banners || {});
          productsRef.current = normalized;
          bannersRef.current = mergedBanners;
          setProducts(normalized);
          setBanners(mergedBanners);
          await localStoreDb.set('catalog', normalized);
          await localStoreDb.set('banners', mergedBanners);
          safeStorage.set(STORAGE_KEYS.FALLBACK_CATALOG, normalized);
          safeStorage.set(STORAGE_KEYS.FALLBACK_BANNERS, mergedBanners);
          setCloudStatus('connected');
          return { ok: true, message: 'Connected — pulled live catalog from Firestore.' };
        }
        await firestoreRest.saveCatalog({ products, banners }, cfg);
        setCloudStatus('connected');
        return { ok: true, message: 'Connected — published current catalog to Firestore.' };
      } catch (err) {
        setCloudStatus('error');
        return { ok: false, message: err.message || 'Connection failed.' };
      }
    },
    [cloudConfig, saveCloudConfig, products, banners]
  );

  const resetDemoCatalog = useCallback(async () => {
    await persistState(DEFAULT_PRODUCTS, DEFAULT_BANNERS, 'Restored default 18-piece catalog.');
  }, [persistState]);

  const exportBackupJson = useCallback(() => {
    const payload = JSON.stringify(
      { brand: BRAND_NAME, exportedAt: new Date().toISOString(), products, banners },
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
      safeCopyText(payload);
      addToast('Backup JSON copied to clipboard.');
    }
  }, [products, banners, addToast]);

  const importBackupJson = useCallback(
    async (rawText) => {
      try {
        const parsed = JSON.parse(rawText);
        if (!parsed || !Array.isArray(parsed.products)) {
          throw new Error('Invalid backup file format.');
        }
        const nextBanners = parsed.banners ? { ...DEFAULT_BANNERS, ...parsed.banners } : banners;
        await persistState(parsed.products, nextBanners, 'Backup imported successfully!');
        return true;
      } catch (e) {
        addToast('Could not import backup JSON.', 'error');
        return false;
      }
    },
    [banners, persistState, addToast]
  );

  const updatePin = useCallback(
    (newPin) => {
      const clean = String(newPin || '').trim();
      if (clean.length < 4) {
        addToast('PIN must be at least 4 characters.', 'error');
        return false;
      }
      setAdminPin(clean);
      safeStorage.set(STORAGE_KEYS.PIN, clean);
      addToast('Admin PIN updated!');
      return true;
    },
    [addToast]
  );

  const openBackdoor = useCallback(() => {
    if (adminUnlocked) setAdminOpen(true);
    else setPinModalOpen(true);
  }, [adminUnlocked]);

  const visibleProducts = useMemo(() => products.filter((p) => !p.hidden), [products]);

  const value = useMemo(
    () => ({
      products,
      visibleProducts,
      banners,
      cloudConfig,
      cloudStatus,
      adminPin,
      adminUnlocked,
      setAdminUnlocked,
      pinModalOpen,
      setPinModalOpen,
      adminOpen,
      setAdminOpen,
      editorTarget,
      setEditorTarget,
      openBackdoor,
      uploadImage,
      saveBanner,
      upsertProduct,
      deleteProduct,
      updateProductField,
      saveCloudConfig,
      testAndSyncCloud,
      resetDemoCatalog,
      exportBackupJson,
      importBackupJson,
      updatePin,
    }),
    [
      products,
      visibleProducts,
      banners,
      cloudConfig,
      cloudStatus,
      adminPin,
      adminUnlocked,
      pinModalOpen,
      adminOpen,
      editorTarget,
      openBackdoor,
      uploadImage,
      saveBanner,
      upsertProduct,
      deleteProduct,
      updateProductField,
      saveCloudConfig,
      testAndSyncCloud,
      resetDemoCatalog,
      exportBackupJson,
      importBackupJson,
      updatePin,
    ]
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
};

/* ============================================================================
   9. SHARED BRAND COMPONENTS
============================================================================ */
const TikTokIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const GoldSvgLogo = ({ className = 'h-9 w-auto' }) => {
  const gradIdRef = useRef(`vntg_g_${Math.random().toString(36).slice(2, 9)}`);
  const gradId = gradIdRef.current;
  return (
    <svg viewBox="0 0 320 96" className={className} role="img" aria-label="VNTG — Vintage But Next Gen">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BF953F" />
          <stop offset="35%" stopColor="#FCF6BA" />
          <stop offset="65%" stopColor="#D4AF37" />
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

const BrandLogo = ({ size = 'md', onClick = null }) => {
  const { banners } = useCatalog();
  const logoBanner = banners['brand.logo'] || DEFAULT_BANNERS['brand.logo'];
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [logoBanner.url]);

  const sizeClass = size === 'sm' ? 'h-9 w-28' : size === 'lg' ? 'h-16 w-48' : 'h-11 w-36';
  const content = imgFailed ? (
    <GoldSvgLogo className={size === 'sm' ? 'h-8 w-auto' : size === 'lg' ? 'h-14 w-auto' : 'h-10 w-auto'} />
  ) : (
    <img
      src={logoBanner.url}
      alt="VNTG™ Logo"
      onError={() => setImgFailed(true)}
      className="h-full w-full object-contain mix-blend-lighten select-none"
      style={{
        objectPosition: `${normalizeEdits(logoBanner.edits).focalX}% ${normalizeEdits(logoBanner.edits).focalY}%`,
        transformOrigin: `${normalizeEdits(logoBanner.edits).focalX}% ${normalizeEdits(logoBanner.edits).focalY}%`,
        filter: buildCssFilter(logoBanner.edits),
        transform: buildImageTransform(logoBanner.edits),
      }}
    />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="VNTG Home"
        className={`${sizeClass} inline-flex items-center justify-center overflow-hidden bg-transparent focus:outline-none cursor-pointer`}
      >
        {content}
      </button>
    );
  }
  return <div className={`${sizeClass} inline-flex items-center justify-center overflow-hidden`}>{content}</div>;
};

const SafeImage = ({
  src,
  edits = DEFAULT_EDIT,
  alt = 'VNTG Menswear',
  className = '',
  fallbackTitle = 'VNTG™',
  disableTransition = false,
}) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={`w-full h-full flex flex-col items-center justify-center bg-[#121212] p-4 text-center ${className}`}>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">{BRAND_NAME}</span>
        <span className="vntg-serif text-sm text-[#FAF8F4] mt-1">{fallbackTitle}</span>
      </div>
    );
  }

  const e = normalizeEdits(edits);

  return (
    <img
      src={src}
      alt={alt}
      loading={disableTransition ? 'eager' : 'lazy'}
      draggable={false}
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${disableTransition ? '' : 'transition-transform duration-500'} ${className}`}
      style={{
        objectPosition: `${e.focalX}% ${e.focalY}%`,
        transformOrigin: `${e.focalX}% ${e.focalY}%`,
        filter: buildCssFilter(e),
        transform: buildImageTransform(e),
      }}
    />
  );
};

const SectionHeading = ({ eyebrow, title, subtitle, centered = false, light = false }) => (
  <div className={`space-y-2.5 mb-10 ${centered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
    {eyebrow && (
      <div className={`inline-flex items-center gap-2 ${centered ? 'justify-center' : ''}`}>
        <span className="w-6 h-px bg-[#D4AF37]" />
        <span className={`text-[11px] font-bold uppercase tracking-widest ${light ? 'text-[#F0CF6E]' : 'text-[#9A7B2C]'}`}>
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
  const [hovered, setHovered] = useState(false);

  const cover = (product.images && product.images[0]) || mkImg(PHOTOS.heroMan);
  const altFrame = (product.images && product.images[1]) || cover;
  const active = hovered ? altFrame : cover;
  const isSaved = wishlist.includes(product.id);
  const isSoldOut = product.stockStatus === 'sold_out';
  const isLowStock = product.stockStatus === 'low_stock';
  const colName = (COLLECTION_MAP[product.collection] && COLLECTION_MAP[product.collection].name) || product.collection;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate('product', { id: product.id })}
      className="group bg-white rounded-2xl border border-[#E7E1D5] hover:border-[#D4AF37] overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
    >
      <div className="relative aspect-[4/5] bg-[#121212] overflow-hidden">
        <SafeImage
          src={active.url}
          edits={active.edits}
          alt={product.name}
          fallbackTitle={colName}
          className={`group-hover:scale-105 ${isSoldOut ? 'opacity-70 grayscale' : ''}`}
        />

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {isSoldOut ? (
            <span className="px-2.5 py-1 rounded-full bg-[#0A0A0A]/90 border border-red-400 text-red-200 text-[10px] font-bold uppercase tracking-wider">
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

        <button
          type="button"
          aria-label="Save item"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id, product.name);
          }}
          className="absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 border border-[#E6DFD3] flex items-center justify-center text-[#0F0F0F] hover:border-[#D4AF37] shadow-md"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
        </button>

        <div className="absolute inset-x-3 bottom-3 pr-12 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 z-10">
          {isSoldOut ? (
            <span className="w-full py-2.5 rounded-xl bg-[#0A0A0A]/90 border border-white/25 text-[#FAF8F4] text-xs font-bold uppercase tracking-wider flex items-center justify-center">
              Sold Out · View
            </span>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, product.sizes[0], product.colors[0] && product.colors[0].name, 1);
                if (onQuickAdded) onQuickAdded();
              }}
              className="w-full py-2.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider shadow-lg flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Quick Add
            </button>
          )}
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#9A7B2C]">{colName}</p>
          <h3 className="text-sm font-semibold text-[#0F0F0F] mt-1 leading-snug line-clamp-2 group-hover:text-[#9A7B2C] transition">
            {product.name}
          </h3>
        </div>
        <div className="mt-3 pt-2.5 border-t border-[#F0EAE0] flex items-center justify-between">
          <span className="text-sm font-bold text-[#0F0F0F]">{formatPrice(product.priceNgn, currency)}</span>
          <div className="flex items-center gap-1">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3 h-3 rounded-full border border-black/20"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

/* ============================================================================
   10. LAYOUT CHROME (Ticker, Header, Mobile Menu, Cart Drawer, Footer)
============================================================================ */
const AnnouncementTicker = () => {
  const line = `${BRAND_NAME} — ${BRAND_MOTTO.toUpperCase()}  •  ${BRAND_TAGLINE.toUpperCase()}  •  ORDER DIRECTLY ON WHATSAPP`;
  return (
    <div className="bg-[#050505] border-b border-[#D4AF37]/25 overflow-hidden py-2">
      <div className="vntg-marquee flex whitespace-nowrap text-[10px] sm:text-xs font-bold tracking-widest text-[#F0CF6E]">
        <span className="mx-8">{line}</span>
        <span className="mx-8">{line}</span>
        <span className="mx-8">{line}</span>
        <span className="mx-8">{line}</span>
      </div>
    </div>
  );
};

const Header = ({ route, navigate, onOpenCart, onOpenMenu }) => {
  const { cartCount, currency, setCurrency } = useStore();
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'collections', label: 'Collections' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="lg:hidden p-2 rounded-lg text-[#FAF8F4] hover:text-[#F0CF6E]"
          >
            <Menu className="w-5 h-5" />
          </button>
          <BrandLogo size="md" onClick={() => navigate('home')} />
        </div>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`relative text-xs font-bold uppercase tracking-widest py-2 transition ${
                route === item.id ? 'text-[#F0CF6E]' : 'text-[#DDD7CA] hover:text-[#F0CF6E]'
              }`}
            >
              {item.label}
              {route === item.id && <span className="absolute inset-x-0 bottom-0 h-0.5 vntg-gold-bg rounded-full" />}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="hidden sm:block bg-[#1A1A1A] border border-[#D4AF37]/40 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#F0CF6E] focus:outline-none cursor-pointer"
          >
            {Object.values(CURRENCIES).map((c) => (
              <option key={c.code} value={c.code} className="bg-[#121212]">
                {c.code}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => navigate('shop')}
            aria-label="Search shop"
            className="p-2 rounded-lg text-[#FAF8F4] hover:text-[#F0CF6E]"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open bag"
            className="relative p-2 rounded-lg text-[#FAF8F4] hover:text-[#F0CF6E]"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="min-w-[18px] h-[18px] px-1 rounded-full vntg-gold-bg text-[#0A0A0A] text-[10px] font-extrabold flex items-center justify-center absolute -top-0.5 -right-0.5">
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
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative z-10 w-80 max-w-[85vw] bg-[#0A0A0A] border-r border-[#D4AF37]/30 h-full flex flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-white/15">
            <BrandLogo size="sm" onClick={() => { navigate('home'); onClose(); }} />
            <button type="button" onClick={onClose} className="p-2 text-[#C8C2B6] hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="mt-6 space-y-1.5">
            {links.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => { navigate(l.id); onClose(); }}
                className={`w-full text-left px-3.5 py-3 rounded-xl text-sm font-bold uppercase tracking-wider ${
                  route === l.id ? 'bg-[#D4AF37]/20 text-[#F0CF6E] border border-[#D4AF37]/40' : 'text-[#FAF8F4] hover:bg-white/10'
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-5 border-t border-white/15 space-y-3">
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full bg-[#1A1A1A] border border-[#D4AF37]/40 rounded-xl px-3 py-2.5 text-sm text-[#F0CF6E] font-semibold"
          >
            {Object.values(CURRENCIES).map((c) => (
              <option key={c.code} value={c.code} className="bg-[#121212]">{c.label}</option>
            ))}
          </select>
          <div className="flex gap-2">
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 text-[#F0CF6E] text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <TikTokIcon className="w-3.5 h-3.5" /> TikTok
            </a>
            <a
              href={buildWhatsAppUrl()}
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

const CartDrawer = ({ open, onClose, navigate }) => {
  const { cart, cartTotalNgn, currency, updateCartQty, removeFromCart } = useStore();
  const { products } = useCatalog();
  if (!open) return null;

  const totalFormatted = formatPrice(cartTotalNgn, currency);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F4] h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 bg-[#0A0A0A] border-b border-[#D4AF37]/30 flex items-center justify-between text-[#FAF8F4]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Your Bag</p>
            <h3 className="vntg-serif text-xl font-semibold">Shopping Cart</h3>
          </div>
          <button type="button" onClick={onClose} className="p-2 text-[#C8C2B6] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <ShoppingBag className="w-10 h-10 text-[#D4AF37]" />
              <p className="vntg-serif text-xl font-semibold text-[#0F0F0F]">Your bag is empty</p>
              <button
                type="button"
                onClick={() => { navigate('shop'); onClose(); }}
                className="px-6 py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
              >
                Explore Shop
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const prod = products.find((p) => p.id === item.productId);
              const img = prod && prod.images && prod.images[0] ? prod.images[0] : mkImg(PHOTOS.heroMan);
              return (
                <div key={item.key} className="flex gap-3.5 bg-white p-3 rounded-2xl border border-[#E7E1D5]">
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-[#121212] shrink-0">
                    <SafeImage src={img.url} edits={img.edits} alt={item.name} />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-[#0F0F0F] line-clamp-1">{item.name}</p>
                        <button type="button" onClick={() => removeFromCart(item.key)} className="text-[#8A8377] hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#6A6459]">Size: {item.size} · Color: {item.color}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-lg border border-[#DCD5C7] bg-[#FAF8F4]">
                        <button type="button" onClick={() => updateCartQty(item.key, -1)} className="p-1.5">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold">{item.qty}</span>
                        <button type="button" onClick={() => updateCartQty(item.key, 1)} className="p-1.5">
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
            <div className="flex justify-between text-sm">
              <span className="text-[#5A554B]">Subtotal</span>
              <span className="font-semibold">{totalFormatted}</span>
            </div>
            <div className="flex justify-between text-base font-bold pt-2 border-t border-[#F0EAE0]">
              <span>Total</span>
              <span>{totalFormatted}</span>
            </div>
            <p className="text-xs text-[#7A7367]">
              Delivery fee will be confirmed on WhatsApp based on your location.
            </p>
            <button
              type="button"
              onClick={() => { navigate('checkout'); onClose(); }}
              className="w-full py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
            >
              Proceed to Checkout
            </button>
            <button
              type="button"
              onClick={() => { navigate('cart'); onClose(); }}
              className="w-full text-center text-xs font-semibold text-[#6A6459] hover:text-[#9A7B2C] underline"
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
  const { openBackdoor } = useCatalog();
  const tapRef = useRef({ count: 0, timer: null });

  const handleCopyrightTap = () => {
    tapRef.current.count += 1;
    if (tapRef.current.timer) window.clearTimeout(tapRef.current.timer);
    if (tapRef.current.count >= 5) {
      tapRef.current.count = 0;
      openBackdoor();
      return;
    }
    tapRef.current.timer = window.setTimeout(() => {
      tapRef.current.count = 0;
    }, 2500);
  };

  return (
    <footer className="bg-[#0A0A0A] text-[#FAF8F4] border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <BrandLogo size="lg" onClick={() => navigate('home')} />
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">{BRAND_MOTTO}</p>
            <p className="text-sm text-[#AFA89A] leading-relaxed">
              {BRAND_TAGLINE} Quality, elegance, and affordability redefining men&apos;s fashion.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VNTG TikTok"
                className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/40 text-[#F0CF6E] hover:bg-[#D4AF37] hover:text-[#0A0A0A] flex items-center justify-center transition"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VNTG WhatsApp"
                className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#D4AF37]/40 text-[#F0CF6E] hover:bg-[#D4AF37] hover:text-[#0A0A0A] flex items-center justify-center transition"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4">Collections</h4>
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

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-[#C8C2B6]">
              <li><button type="button" onClick={() => navigate('home')} className="hover:text-[#F0CF6E]">Home</button></li>
              <li><button type="button" onClick={() => navigate('shop')} className="hover:text-[#F0CF6E]">Shop All</button></li>
              <li><button type="button" onClick={() => navigate('collections')} className="hover:text-[#F0CF6E]">Collections</button></li>
              <li><button type="button" onClick={() => navigate('about')} className="hover:text-[#F0CF6E]">About VNTG™</button></li>
              <li><button type="button" onClick={() => navigate('contact')} className="hover:text-[#F0CF6E]">Contact</button></li>
              <li><button type="button" onClick={() => navigate('cart')} className="hover:text-[#F0CF6E]">Shopping Bag</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-4">Direct Orders</h4>
            <p className="text-sm text-[#AFA89A] leading-relaxed">
              Every order is confirmed personally on WhatsApp. Delivery fee will be confirmed based on your location.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#F0CF6E] hover:underline"
            >
              <Phone className="w-4 h-4" /> {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8A8377]">
          <p onClick={handleCopyrightTap} className="select-none cursor-default">
            © {new Date().getFullYear()} {BRAND_NAME} — {BRAND_SUBTITLE}. All rights reserved.
          </p>
          <p className="text-[#D4AF37] font-medium tracking-wider">{BRAND_MOTTO}</p>
        </div>
      </div>
    </footer>
  );
};

/* ============================================================================
   11. ALL 8 STOREFRONT PAGES
============================================================================ */
const HomePage = ({ navigate, onOpenCart }) => {
  const { visibleProducts, banners } = useCatalog();
  const hero = banners['hero.main'] || DEFAULT_BANNERS['hero.main'];
  const about = banners['about.editorial'] || DEFAULT_BANNERS['about.editorial'];
  const lb1 = banners['lookbook.one'] || DEFAULT_BANNERS['lookbook.one'];
  const lb2 = banners['lookbook.two'] || DEFAULT_BANNERS['lookbook.two'];
  const lb3 = banners['lookbook.three'] || DEFAULT_BANNERS['lookbook.three'];

  const featured = useMemo(() => {
    const f = visibleProducts.filter((p) => p.featured);
    return f.length > 0 ? f : visibleProducts.slice(0, 6);
  }, [visibleProducts]);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[82vh] bg-[#0A0A0A] overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <SafeImage src={hero.url} edits={hero.edits} alt="VNTG Menswear Hero" className="vntg-kenburns" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-[#0A0A0A]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A0A0A]/75 border border-[#D4AF37]/60 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#F0CF6E]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#FCF6BA]">
                {BRAND_MOTTO}
              </span>
            </div>
            <h1 className="vntg-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-[#FAF8F4] leading-tight">
              VINTAGE BUT <br />
              <span className="vntg-gold-text">NEXT GEN</span>
            </h1>
            <p className="text-base sm:text-lg text-[#DDD7CA] max-w-xl leading-relaxed">
              {BRAND_TAGLINE} Quality, elegance, and affordability redefining men&apos;s fashion.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => navigate('shop')}
                className="px-7 py-4 rounded-xl vntg-btn-gold text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-xl"
              >
                Shop Collection <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('collections')}
                className="px-7 py-4 rounded-xl bg-[#0A0A0A]/60 border border-[#D4AF37]/70 text-[#FCF6BA] hover:bg-[#D4AF37]/15 text-xs sm:text-sm font-bold uppercase tracking-wider"
              >
                Explore Lookbook
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          eyebrow="Shop By Category"
          title="The Six VNTG™ Collections"
          subtitle="Built around the essentials and statement pieces every confident wardrobe demands."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLECTIONS.map((col) => {
            const cover = banners[col.bannerKey] || { url: col.defaultImage, edits: DEFAULT_EDIT };
            const count = visibleProducts.filter((p) => p.collection === col.id).length;
            return (
              <div
                key={col.id}
                onClick={() => navigate('shop', { category: col.id })}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#121212] cursor-pointer border border-[#E2DACB] hover:border-[#D4AF37] transition shadow-sm hover:shadow-xl"
              >
                <SafeImage src={cover.url} edits={cover.edits} alt={col.name} className="group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">
                    {count} {count === 1 ? 'Piece' : 'Pieces'}
                  </span>
                  <h3 className="vntg-serif text-2xl font-semibold text-[#FAF8F4] mt-1">{col.name}</h3>
                  <p className="text-xs text-[#CFC9BC] mt-1 line-clamp-2">{col.tagline}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Pieces */}
      <section className="bg-white border-y border-[#ECE6DA] py-20">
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
              className="self-start md:self-auto mb-10 px-5 py-2.5 rounded-xl bg-[#0A0A0A] text-[#F0CF6E] border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
            >
              Shop All {visibleProducts.length} Pieces <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.slice(0, 6).map((p) => (
              <ProductCard key={p.id} product={p} navigate={navigate} onQuickAdded={onOpenCart} />
            ))}
          </div>
        </div>
      </section>

      {/* About Manifesto */}
      <section className="bg-[#0A0A0A] text-[#FAF8F4] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#D4AF37]/35">
              <SafeImage src={about.url} edits={about.edits} alt="About VNTG Menswear" />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading eyebrow="About VNTG™" title="More Than Clothing — A Statement of Legacy" light />
            <p className="text-sm sm:text-base text-[#D4CEC2] leading-relaxed">{ABOUT_PARAGRAPHS[0]}</p>
            <p className="text-sm sm:text-base text-[#D4CEC2] leading-relaxed">{ABOUT_PARAGRAPHS[1]}</p>
            <p className="vntg-serif text-xl font-semibold text-[#F0CF6E]">
              {ABOUT_PARAGRAPHS[2]} <br /> {ABOUT_PARAGRAPHS[3]}
            </p>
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

      {/* Lookbook Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading eyebrow="Editorial Lookbook" title="Styled for Confidence" centered />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { banner: lb1, title: 'Tailored Street', cat: 'jackets' },
            { banner: lb2, title: 'Leather & Gold', cat: 'jackets' },
            { banner: lb3, title: 'Legacy Timepieces', cat: 'wristwatches' },
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => navigate('shop', { category: item.cat })}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#121212] cursor-pointer border border-[#E7E1D5] hover:border-[#D4AF37]"
            >
              <SafeImage src={item.banner.url} edits={item.banner.edits} alt={item.title} className="group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="vntg-serif text-xl font-semibold text-[#FAF8F4]">{item.title}</h3>
                <p className="text-xs font-bold uppercase tracking-widest text-[#F0CF6E] mt-1">Shop The Look →</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TikTok Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-[#0A0A0A] border border-[#D4AF37]/40 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-[#F0CF6E] text-xs font-bold uppercase tracking-widest">
              <TikTokIcon className="w-4 h-4" /> Official TikTok
            </div>
            <h2 className="vntg-serif text-3xl font-semibold text-[#FAF8F4]">
              Follow {TIKTOK_HANDLE} for Live Drops
            </h2>
            <p className="text-sm text-[#CFC9BC]">
              Close-up fabric reveals, unboxing clips, and outfit inspiration directly from the VNTG™ studio.
            </p>
          </div>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 shrink-0"
          >
            <TikTokIcon className="w-4 h-4" /> Watch on TikTok
          </a>
        </div>
      </section>
    </div>
  );
};

const ShopPage = ({ navigate, initialParams = {}, onOpenCart }) => {
  const { currency } = useStore();
  const { visibleProducts } = useCatalog();
  const [category, setCategory] = useState(initialParams.category || 'all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(200000);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    if (initialParams && initialParams.category) setCategory(initialParams.category);
  }, [initialParams]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = visibleProducts.filter((p) => {
      if (category !== 'all' && p.collection !== category) return false;
      if (q && !`${p.name} ${p.collection} ${p.description}`.toLowerCase().includes(q)) return false;
      if (p.priceNgn > maxPrice) return false;
      if (selectedSize && !p.sizes.includes(selectedSize)) return false;
      if (selectedColor && !p.colors.some((c) => c.name === selectedColor)) return false;
      return true;
    });
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceNgn - b.priceNgn);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceNgn - a.priceNgn);
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [visibleProducts, category, search, maxPrice, selectedSize, selectedColor, sortBy]);

  const resetFilters = () => {
    setCategory('all');
    setSearch('');
    setMaxPrice(200000);
    setSelectedSize('');
    setSelectedColor('');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <SectionHeading
        eyebrow="The Collection"
        title={category === 'all' ? `Shop All ${BRAND_NAME}` : (COLLECTION_MAP[category] && COLLECTION_MAP[category].name) || 'Shop'}
      />

      <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
        <button
          type="button"
          onClick={() => setCategory('all')}
          className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border ${
            category === 'all' ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]' : 'bg-white border-[#E0D9CA]'
          }`}
        >
          All ({visibleProducts.length})
        </button>
        {COLLECTIONS.map((col) => (
          <button
            key={col.id}
            type="button"
            onClick={() => setCategory(col.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border ${
              category === col.id ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]' : 'bg-white border-[#E0D9CA]'
            }`}
          >
            {col.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8A8377] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pieces..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-[#E0D9CA] text-sm focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFilterOpen((v) => !v)}
            className="px-4 py-3 rounded-xl bg-white border border-[#E0D9CA] text-xs font-bold flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#9A7B2C]" /> Filters
          </button>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 rounded-xl bg-white border border-[#E0D9CA] text-xs font-semibold focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {filterOpen && (
        <div className="bg-white border border-[#E7E1D5] rounded-2xl p-5 mb-8 grid sm:grid-cols-3 gap-5">
          <div>
            <p className="text-xs font-bold uppercase mb-2">Max Price: {formatPrice(maxPrice, currency)}</p>
            <input
              type="range"
              min={25000}
              max={200000}
              step={5000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#D4AF37]"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase mb-2">Size</p>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCD5C7] text-xs"
            >
              <option value="">All Sizes</option>
              {['S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36', '38', '40', '41', '42', '43', '44', '45', '40mm', '42mm', '44mm'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <p className="text-xs font-bold uppercase mb-2">Color</p>
            <select
              value={selectedColor}
              onChange={(e) => setSelectedColor(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#DCD5C7] text-xs"
            >
              <option value="">All Colors</option>
              {Object.keys(COLOR_SWATCHES).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {(category !== 'all' || search || selectedSize || selectedColor || maxPrice < 200000) && (
        <div className="mb-6 flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-bold text-[#9A7B2C] underline"
          >
            Reset all filters
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E7E1D5] p-12 text-center space-y-4">
          <p className="vntg-serif text-2xl">No matching pieces found</p>
          <button type="button" onClick={resetFilters} className="px-6 py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} navigate={navigate} onQuickAdded={onOpenCart} />
          ))}
        </div>
      )}
    </div>
  );
};

const CollectionsPage = ({ navigate }) => {
  const { visibleProducts, banners } = useCatalog();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <SectionHeading
        eyebrow="Curated Categories"
        title="Collections"
        subtitle="Six cohesive pillars bridging timeless vintage character and next-gen menswear luxury."
      />
      {COLLECTIONS.map((col, idx) => {
        const cover = banners[col.bannerKey] || { url: col.defaultImage, edits: DEFAULT_EDIT };
        const items = visibleProducts.filter((p) => p.collection === col.id);
        return (
          <div key={col.id} className="grid lg:grid-cols-12 bg-white border border-[#E7E1D5] rounded-3xl overflow-hidden shadow-sm">
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <div className="aspect-[4/3] lg:h-full min-h-[280px]">
                <SafeImage src={cover.url} edits={cover.edits} alt={col.name} />
              </div>
            </div>
            <div className={`lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <span className="text-xs font-bold uppercase tracking-widest text-[#9A7B2C]">
                0{idx + 1} · {items.length} Pieces
              </span>
              <h3 className="vntg-serif text-3xl sm:text-4xl font-semibold text-[#0F0F0F]">{col.name}</h3>
              <p className="text-sm sm:text-base text-[#5A554B]">{col.tagline}</p>
              <button
                type="button"
                onClick={() => navigate('shop', { category: col.id })}
                className="self-start px-6 py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
              >
                Shop {col.name} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const ProductDetailPage = ({ productId, navigate, onOpenCart }) => {
  const { currency, addToCart, wishlist, toggleWishlist } = useStore();
  const { products, visibleProducts } = useCatalog();
  const product = products.find((p) => p.id === productId) || visibleProducts[0] || products[0];

  const [imgIdx, setImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState((product && product.sizes[0]) || '');
  const [selectedColor, setSelectedColor] = useState((product && product.colors[0] && product.colors[0].name) || '');
  const [qty, setQty] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    setImgIdx(0);
    setSelectedSize((product && product.sizes[0]) || '');
    setSelectedColor((product && product.colors[0] && product.colors[0].name) || '');
    setQty(1);
  }, [product && product.id]);

  if (!product) return null;

  const activeImg = (product.images && product.images[imgIdx]) || mkImg(PHOTOS.heroMan);
  const isSoldOut = product.stockStatus === 'sold_out';
  const isSaved = wishlist.includes(product.id);
  const colName = (COLLECTION_MAP[product.collection] && COLLECTION_MAP[product.collection].name) || product.collection;
  const related = visibleProducts.filter((p) => p.collection === product.collection && p.id !== product.id).slice(0, 3);

  const handleInstantWhatsApp = () => {
    const text = isSoldOut
      ? `Hello ${BRAND_NAME}! Please notify me when *${product.name}* (${colName}, Size: ${selectedSize}, Color: ${selectedColor}) is restocked.`
      : buildOrderMessage({
          items: [{ name: product.name, collectionName: colName, priceNgn: product.priceNgn, size: selectedSize, color: selectedColor, qty }],
          customer: null,
          totalFormatted: formatPrice(product.priceNgn * qty, currency),
          currencyCode: currency,
        });
    safeOpenUrl(buildWhatsAppUrl(text));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#121212] border border-[#E7E1D5]">
            <SafeImage src={activeImg.url} edits={activeImg.edits} alt={product.name} />
          </div>
          <div className="flex gap-2.5 overflow-x-auto pb-1">
            {product.images.map((im, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setImgIdx(i)}
                className={`w-20 h-24 rounded-xl overflow-hidden border-2 shrink-0 ${
                  imgIdx === i ? 'border-[#D4AF37]' : 'border-transparent opacity-70'
                }`}
              >
                <SafeImage src={im.url} edits={im.edits} alt={`${product.name} ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#9A7B2C]">{colName}</p>
            <h1 className="vntg-serif text-3xl sm:text-4xl font-semibold text-[#0F0F0F] mt-1">{product.name}</h1>
            <div className="flex items-center justify-between mt-3">
              <p className="text-2xl font-bold">{formatPrice(product.priceNgn, currency)}</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold">
                <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" /> {product.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <p className="text-sm text-[#4F4A40] leading-relaxed">{product.description}</p>

          <div>
            <p className="text-xs font-bold uppercase mb-2">Color: {selectedColor}</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold ${
                    selectedColor === c.name ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]' : 'bg-white border-[#DCD5C7]'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold uppercase">Size: {selectedSize}</p>
              <button type="button" onClick={() => setSizeGuideOpen(true)} className="text-xs font-semibold text-[#9A7B2C] underline">
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`min-w-[48px] px-3.5 py-2.5 rounded-xl border text-xs font-bold ${
                    selectedSize === s ? 'bg-[#0A0A0A] text-[#F0CF6E] border-[#0A0A0A]' : 'bg-white border-[#DCD5C7]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {isSoldOut ? (
              <button
                type="button"
                disabled
                className="w-full py-4 rounded-xl bg-[#E4DFD5] text-[#6A6459] text-xs font-bold uppercase cursor-not-allowed"
              >
                Currently Sold Out
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center rounded-xl border border-[#DCD5C7] bg-white">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold">{qty}</span>
                  <button type="button" onClick={() => setQty((q) => q + 1)} className="p-3">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, selectedSize, selectedColor, qty);
                    onOpenCart();
                  }}
                  className="flex-1 py-4 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider"
                >
                  Add to Bag
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  className="w-12 h-12 rounded-xl border border-[#DCD5C7] bg-white flex items-center justify-center"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleInstantWhatsApp}
              className="w-full py-3.5 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/60 text-[#F0CF6E] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              {isSoldOut ? 'Request Restock on WhatsApp' : 'Order Directly on WhatsApp'}
            </button>
          </div>

          <div className="bg-white border border-[#E7E1D5] rounded-2xl p-4 space-y-2 text-xs text-[#4F4A40]">
            <div className="flex justify-between"><strong>Fabric:</strong><span>{product.fabric}</span></div>
            <div className="flex justify-between"><strong>Fit:</strong><span>{product.fitNote}</span></div>
            <div className="flex justify-between"><strong>Delivery:</strong><span>Confirmed on WhatsApp</span></div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="pt-8 border-t border-[#E7E1D5]">
          <SectionHeading eyebrow="Complete The Look" title={`More in ${colName}`} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} navigate={navigate} onQuickAdded={onOpenCart} />
            ))}
          </div>
        </section>
      )}

      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75" onClick={() => setSizeGuideOpen(false)} />
          <div className="relative z-10 w-full max-w-md bg-white rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="vntg-serif text-2xl font-semibold">{colName} Size Guide</h3>
              <button type="button" onClick={() => setSizeGuideOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-[#5A554B]">
              True-to-size luxury menswear cut. Message us on WhatsApp ({WHATSAPP_DISPLAY}) if you&apos;d like tailored sizing advice.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const AboutPage = ({ navigate }) => {
  const { banners } = useCatalog();
  const about = banners['about.editorial'] || DEFAULT_BANNERS['about.editorial'];
  return (
    <div className="pb-20 space-y-16">
      <section className="bg-[#0A0A0A] text-[#FAF8F4] py-20 border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading eyebrow="Our Story" title="About VNTG™" subtitle={BRAND_MOTTO} light />
            {ABOUT_PARAGRAPHS.map((para, i) => (
              <p key={i} className={i >= 2 ? 'vntg-serif text-xl font-semibold text-[#F0CF6E]' : 'text-sm sm:text-base text-[#D8D2C6] leading-relaxed'}>
                {para}
              </p>
            ))}
            <button
              type="button"
              onClick={() => navigate('shop')}
              className="px-6 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
            >
              Explore Shop <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#D4AF37]/40">
              <SafeImage src={about.url} edits={about.edits} alt="About VNTG Menswear" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Pillars" title={BRAND_MOTTO} centered />
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: '01', t: 'Elegance', d: 'Obsidian-and-gold sophistication designed for quiet presence.' },
            { n: '02', t: 'Fashion', d: 'Six cohesive menswear collections tailored for the next generation.' },
            { n: '03', t: 'Quality', d: 'Heavyweight fabrics and refined construction built to endure.' },
          ].map((p) => (
            <div key={p.n} className="bg-white border border-[#E7E1D5] rounded-2xl p-7 space-y-2">
              <span className="vntg-serif text-3xl text-[#D4AF37] font-semibold">{p.n}</span>
              <h3 className="vntg-serif text-2xl font-semibold">{p.t}</h3>
              <p className="text-sm text-[#5A554B]">{p.d}</p>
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
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hello ${BRAND_NAME}! My name is ${name}.\n\n${message}`;
    safeOpenUrl(buildWhatsAppUrl(text));
    addToast('Opening WhatsApp chat...');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <SectionHeading eyebrow="Get In Touch" title={`Contact ${BRAND_NAME}`} centered />
      <div className="grid md:grid-cols-2 gap-6">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#0A0A0A] text-[#FAF8F4] border border-[#D4AF37]/40 rounded-3xl p-8 space-y-3 block"
        >
          <MessageCircle className="w-8 h-8 text-[#F0CF6E]" />
          <h3 className="vntg-serif text-2xl font-semibold">WhatsApp Direct</h3>
          <p className="text-base font-bold text-[#F0CF6E]">{WHATSAPP_DISPLAY}</p>
        </a>
        <a
          href={TIKTOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white border border-[#E7E1D5] rounded-3xl p-8 space-y-3 block"
        >
          <TikTokIcon className="w-8 h-8 text-[#0A0A0A]" />
          <h3 className="vntg-serif text-2xl font-semibold">Official TikTok</h3>
          <p className="text-base font-bold text-[#9A7B2C]">{TIKTOK_HANDLE}</p>
        </a>
      </div>
      <form onSubmit={handleSubmit} className="bg-white border border-[#E7E1D5] rounded-3xl p-8 space-y-4">
        <h3 className="vntg-serif text-2xl font-semibold">Send a WhatsApp Inquiry</h3>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] text-sm"
        />
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help you?"
          className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] text-sm"
        />
        <button type="submit" className="px-7 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2">
          <MessageCircle className="w-4 h-4" /> Continue on WhatsApp
        </button>
      </form>
    </div>
  );
};

const CartPage = ({ navigate }) => {
  const { cart, cartTotalNgn, currency, updateCartQty, removeFromCart } = useStore();
  const totalFormatted = formatPrice(cartTotalNgn, currency);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <SectionHeading eyebrow="Shopping Bag" title="Your Cart" />
      {cart.length === 0 ? (
        <div className="bg-white border border-[#E7E1D5] rounded-3xl p-12 text-center space-y-4">
          <p className="vntg-serif text-2xl">Your bag is empty</p>
          <button type="button" onClick={() => navigate('shop')} className="px-7 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase">
            Shop Collection
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div key={item.key} className="bg-white border border-[#E7E1D5] rounded-2xl p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase text-[#9A7B2C] font-bold">{item.collectionName}</p>
                  <h3 className="text-base font-semibold">{item.name}</h3>
                  <p className="text-xs text-[#6A6459]">Size: {item.size} · Color: {item.color}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="inline-flex items-center rounded-xl border border-[#DCD5C7]">
                    <button type="button" onClick={() => updateCartQty(item.key, -1)} className="p-2"><Minus className="w-3.5 h-3.5" /></button>
                    <span className="px-3 text-xs font-bold">{item.qty}</span>
                    <button type="button" onClick={() => updateCartQty(item.key, 1)} className="p-2"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                  <span className="font-bold">{formatPrice(item.priceNgn * item.qty, currency)}</span>
                  <button type="button" onClick={() => removeFromCart(item.key)} className="text-red-500"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-4 bg-white border border-[#E7E1D5] rounded-2xl p-6 space-y-4">
            <h3 className="vntg-serif text-xl font-semibold">Order Summary</h3>
            <div className="flex justify-between text-sm"><span>Subtotal</span><span className="font-semibold">{totalFormatted}</span></div>
            <div className="flex justify-between text-base font-bold pt-2 border-t border-[#F0EAE0]"><span>Total</span><span>{totalFormatted}</span></div>
            <p className="text-xs text-[#7A7367]">Delivery fee will be confirmed on WhatsApp based on your location.</p>
            <button type="button" onClick={() => navigate('checkout')} className="w-full py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase">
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
  const [customer, setCustomer] = useState({ fullName: '', phone: '', city: '', address: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const totalFormatted = formatPrice(cartTotalNgn, currency);
  const message = buildOrderMessage({ items: cart, customer, totalFormatted, currencyCode: currency });
  const waUrl = buildWhatsAppUrl(message);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    safeOpenUrl(waUrl);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <p className="vntg-serif text-3xl">Your bag is empty</p>
        <button type="button" onClick={() => navigate('shop')} className="px-7 py-3.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase">
          Shop Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <SectionHeading eyebrow="WhatsApp Order Checkout" title="Complete Your Order" />
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white border border-[#E7E1D5] rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input type="text" required placeholder="Full Name *" value={customer.fullName} onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })} className="px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] text-sm" />
            <input type="tel" required placeholder="Phone / WhatsApp *" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} className="px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] text-sm" />
          </div>
          <input type="text" required placeholder="State / City *" value={customer.city} onChange={(e) => setCustomer({ ...customer, city: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] text-sm" />
          <input type="text" required placeholder="Delivery Address *" value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] text-sm" />
          <textarea rows={3} placeholder="Order Notes (Optional)" value={customer.notes} onChange={(e) => setCustomer({ ...customer, notes: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[#FAF8F4] border border-[#DFD8CA] text-sm" />
          <button type="submit" className="w-full py-4 rounded-xl vntg-btn-gold text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2">
            <MessageCircle className="w-4 h-4" /> Complete Order on WhatsApp
          </button>

          {submitted && (
            <div className="p-5 rounded-2xl bg-[#0A0A0A] text-[#FAF8F4] border border-[#D4AF37]/50 space-y-3">
              <div className="flex items-center gap-2 text-[#F0CF6E] text-sm font-bold">
                <CheckCircle className="w-4 h-4" /> Redirecting to WhatsApp
              </div>
              <pre className="text-xs text-[#CFC9BC] whitespace-pre-wrap font-mono bg-[#121212] p-3 rounded-xl max-h-48 overflow-y-auto">{message}</pre>
              <div className="flex flex-wrap gap-2">
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold inline-flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" /> Open WhatsApp Chat
                </a>
                <button
                  type="button"
                  onClick={async () => {
                    await safeCopyText(message);
                    addToast('Order summary copied!');
                  }}
                  className="px-4 py-2.5 rounded-xl border border-[#D4AF37] text-[#F0CF6E] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" /> Copy Order Summary
                </button>
                <button type="button" onClick={() => { clearCart(); navigate('home'); }} className="px-4 py-2.5 rounded-xl border border-white/20 text-xs">
                  Clear Bag
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="lg:col-span-5 bg-white border border-[#E7E1D5] rounded-3xl p-6 space-y-4">
          <h3 className="vntg-serif text-xl font-semibold">Order Summary</h3>
          <div className="space-y-2 text-xs">
            {cart.map((item) => (
              <div key={item.key} className="flex justify-between pb-2 border-b border-[#F0EAE0]">
                <span>{item.name} ({item.size}, {item.color}) × {item.qty}</span>
                <strong>{formatPrice(item.priceNgn * item.qty, currency)}</strong>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-base font-bold">
            <span>Total</span>
            <span>{totalFormatted}</span>
          </div>
          <p className="text-xs text-[#7A7367]">Delivery fee will be confirmed on WhatsApp based on your location.</p>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   12. HIDDEN BACKDOOR ADMIN CMS & PHOTO EDITOR
============================================================================ */
const PinModal = () => {
  const { pinModalOpen, setPinModalOpen, adminPin, setAdminUnlocked, setAdminOpen } = useCatalog();
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [err, setErr] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState(0);
  const [nowTick, setNowTick] = useState(Date.now());

  useEffect(() => {
    if (!lockedUntil || lockedUntil <= Date.now()) return undefined;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNowTick(t);
      if (t >= lockedUntil) {
        setLockedUntil(0);
        setAttempts(0);
        setErr('');
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [lockedUntil]);

  const closeModal = () => {
    setPinModalOpen(false);
    setPin('');
    setShowPin(false);
    setErr('');
  };

  if (!pinModalOpen) return null;

  const remainingSec = lockedUntil > nowTick ? Math.ceil((lockedUntil - nowTick) / 1000) : 0;

  const submit = (e) => {
    e.preventDefault();
    if (remainingSec > 0) return;
    if (pin.trim() === adminPin) {
      setAdminUnlocked(true);
      setPinModalOpen(false);
      setAdminOpen(true);
      setPin('');
      setShowPin(false);
      setErr('');
      setAttempts(0);
      setLockedUntil(0);
    } else {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      setPin('');
      if (nextAttempts >= 5) {
        const until = Date.now() + 15000;
        setLockedUntil(until);
        setNowTick(Date.now());
        setErr('Too many attempts. Try again in 15s.');
      } else {
        setErr(`Incorrect PIN (${5 - nextAttempts} attempt${5 - nextAttempts === 1 ? '' : 's'} left).`);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={closeModal} />
      <div className="relative z-10 w-full max-w-sm bg-[#121212] border border-[#D4AF37]/50 rounded-2xl p-6 text-[#FAF8F4] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#F0CF6E] font-bold">
            <Lock className="w-5 h-5" /> VNTG™ Admin Access
          </div>
          <button type="button" onClick={closeModal} aria-label="Close"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <div className="relative">
            <input
              type={showPin ? 'text' : 'password'}
              autoFocus
              autoComplete="off"
              disabled={remainingSec > 0}
              value={pin}
              onChange={(e) => { setPin(e.target.value); setErr(''); }}
              placeholder="Enter Admin PIN"
              className="w-full pl-4 pr-11 py-3 rounded-xl bg-[#0A0A0A] border border-white/15 text-sm focus:border-[#D4AF37] focus:outline-none disabled:opacity-50"
            />
            <button
              type="button"
              onClick={() => setShowPin((v) => !v)}
              aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A9386] hover:text-[#F0CF6E]"
            >
              {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {err && (
            <p className="text-xs text-red-400">
              {remainingSec > 0 ? `Too many attempts. Try again in ${remainingSec}s.` : err}
            </p>
          )}
          <button
            type="submit"
            disabled={remainingSec > 0}
            className="w-full py-3 rounded-xl vntg-btn-gold text-xs font-bold uppercase flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Unlock className="w-4 h-4" /> {remainingSec > 0 ? `Locked (${remainingSec}s)` : 'Unlock Admin'}
          </button>
        </form>
        <p className="text-[11px] text-[#9A9386] text-center">Authorized administrators only.</p>
      </div>
    </div>
  );
};

const PhotoEditorModal = () => {
  const { editorTarget, setEditorTarget, uploadImage } = useCatalog();
  const { addToast } = useStore();
  const [url, setUrl] = useState('');
  const [edits, setEdits] = useState({ ...DEFAULT_EDIT });
  const [editorTab, setEditorTab] = useState('focal'); // focal | adjust
  const [previewAspect, setPreviewAspect] = useState('aspect-[4/5]');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [draggingFocal, setDraggingFocal] = useState(false);
  const fileRef = useRef(null);
  const previewRef = useRef(null);

  useEffect(() => {
    if (editorTarget) {
      setUrl(editorTarget.url || '');
      setEdits(normalizeEdits(editorTarget.edits));
      setEditorTab('focal');
      setPreviewAspect(editorTarget.defaultAspect || 'aspect-[4/5]');
      setErrorMsg('');
    }
  }, [editorTarget]);

  if (!editorTarget) return null;

  const updateFocalFromPointer = (clientX, clientY) => {
    const el = previewRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.round(clampNum(((clientX - rect.left) / rect.width) * 100, 0, 100, 50));
    const y = Math.round(clampNum(((clientY - rect.top) / rect.height) * 100, 0, 100, 50));
    setEdits((prev) => ({ ...prev, focalX: x, focalY: y }));
  };

  const handlePreviewPointerDown = (e) => {
    e.preventDefault();
    setDraggingFocal(true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) {}
    updateFocalFromPointer(e.clientX, e.clientY);
  };

  const handlePreviewPointerMove = (e) => {
    if (!draggingFocal) return;
    updateFocalFromPointer(e.clientX, e.clientY);
  };

  const handlePreviewPointerUp = (e) => {
    setDraggingFocal(false);
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (_) {}
  };

  const updateAdjustSlider = (key, rawValue) => {
    const value = Number(rawValue);
    setEdits((prev) => {
      const next = { ...prev, [key]: value, preset: 'custom' };
      // Prevent VNTG Noir (grayscale: 100) from making the Saturation slider appear broken
      if (key === 'saturate' && value > 0 && prev.grayscale > 0) {
        next.grayscale = 0;
      }
      return normalizeEdits(next);
    });
  };

  const resetFraming = () => {
    setEdits((prev) => ({
      ...prev,
      focalX: DEFAULT_EDIT.focalX,
      focalY: DEFAULT_EDIT.focalY,
      zoom: DEFAULT_EDIT.zoom,
      rotate: DEFAULT_EDIT.rotate,
      flipX: DEFAULT_EDIT.flipX,
    }));
  };

  const resetAdjust = () => {
    setEdits((prev) => ({
      ...prev,
      brightness: DEFAULT_EDIT.brightness,
      contrast: DEFAULT_EDIT.contrast,
      saturate: DEFAULT_EDIT.saturate,
      sepia: DEFAULT_EDIT.sepia,
      grayscale: DEFAULT_EDIT.grayscale,
      preset: 'original',
    }));
  };

  const resetAll = () => {
    setEdits({ ...DEFAULT_EDIT });
  };

  const handleFile = async (file) => {
    if (!file) return;
    setBusy(true);
    setErrorMsg('');
    try {
      const res = await uploadImage(file);
      setUrl(res.url);
      addToast(res.source === 'cloud' ? 'Uploaded to Firebase Storage!' : 'Photo loaded locally.');
    } catch (e) {
      setErrorMsg(e.message || 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleSave = async () => {
    if (!String(url || '').trim()) {
      setErrorMsg('Upload a photo or paste a valid image URL before saving.');
      return;
    }
    setBusy(true);
    setErrorMsg('');
    try {
      await editorTarget.onSave(url.trim(), normalizeEdits(edits));
      setEditorTarget(null);
    } catch (e) {
      setErrorMsg(e.message || 'Save failed.');
    } finally {
      setBusy(false);
    }
  };

  const aspectOptions = [
    { id: 'aspect-[4/5]', label: '4:5 Card' },
    { id: 'aspect-[4/3]', label: '4:3' },
    { id: 'aspect-[16/10]', label: '16:10 Banner' },
    { id: 'aspect-square', label: '1:1' },
  ];

  const focalSliders = [
    { k: 'focalX', l: 'Horizontal Focus (X)', min: 0, max: 100, step: 1, fmt: (v) => `${Math.round(v)}%` },
    { k: 'focalY', l: 'Vertical Focus (Y)', min: 0, max: 100, step: 1, fmt: (v) => `${Math.round(v)}%` },
    { k: 'zoom', l: 'Zoom', min: 1, max: 2.5, step: 0.05, fmt: (v) => `${Number(v).toFixed(2)}×` },
  ];

  const adjustSliders = [
    { k: 'brightness', l: 'Brightness', min: 50, max: 150, step: 1, fmt: (v) => `${Math.round(v)}%` },
    { k: 'contrast', l: 'Contrast', min: 50, max: 160, step: 1, fmt: (v) => `${Math.round(v)}%` },
    { k: 'saturate', l: 'Saturation', min: 0, max: 180, step: 1, fmt: (v) => `${Math.round(v)}%` },
    { k: 'sepia', l: 'Warmth / Sepia', min: 0, max: 100, step: 1, fmt: (v) => `${Math.round(v)}%` },
    { k: 'grayscale', l: 'Grayscale (B&W)', min: 0, max: 100, step: 1, fmt: (v) => `${Math.round(v)}%` },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setEditorTarget(null)} />
      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] bg-[#121212] border border-[#D4AF37]/50 rounded-2xl overflow-hidden flex flex-col text-[#FAF8F4]">
        <div className="px-5 py-3.5 bg-[#0A0A0A] border-b border-white/15 flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-[#F0CF6E] truncate">{editorTarget.title || 'Photo Editor'}</h3>
          <div className="flex items-center gap-3 shrink-0">
            <button type="button" onClick={resetAll} className="text-[11px] font-semibold text-[#CFC9BC] hover:text-[#F0CF6E] underline">
              Reset All
            </button>
            <button type="button" onClick={() => setEditorTarget(null)} aria-label="Close"><X className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto grid md:grid-cols-12 gap-5 p-5">
          <div className="md:col-span-7 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] text-[#9A9386]">Click or drag image to set focal point</span>
              <div className="flex gap-1">
                {aspectOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPreviewAspect(opt.id)}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold border ${
                      previewAspect === opt.id
                        ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#FCF6BA]'
                        : 'border-white/15 bg-[#0A0A0A] text-[#9A9386]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full flex items-center justify-center bg-black rounded-xl border border-white/15 p-2">
              <div
                ref={previewRef}
                onPointerDown={handlePreviewPointerDown}
                onPointerMove={handlePreviewPointerMove}
                onPointerUp={handlePreviewPointerUp}
                onPointerCancel={handlePreviewPointerUp}
                className={`relative w-full max-h-[420px] ${previewAspect} rounded-lg overflow-hidden bg-black cursor-crosshair touch-none select-none`}
              >
                <SafeImage src={url} edits={edits} alt="Preview" disableTransition />
                <div
                  className="pointer-events-none absolute w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FCF6BA] shadow-[0_0_0_2px_rgba(0,0,0,0.65)] flex items-center justify-center"
                  style={{ left: `${edits.focalX}%`, top: `${edits.focalY}%` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { handleFile(e.target.files[0]); e.target.value = ''; }} />
              <button type="button" disabled={busy} onClick={() => fileRef.current && fileRef.current.click()} className="px-4 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold flex items-center gap-1.5 shrink-0">
                <Upload className="w-3.5 h-3.5" /> {busy ? 'Uploading...' : 'Upload Photo'}
              </button>
              <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Or paste https:// URL" className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs focus:border-[#D4AF37] focus:outline-none" />
            </div>
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-950/70 border border-red-400 text-xs text-red-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" /> {errorMsg}
              </div>
            )}
          </div>

          <div className="md:col-span-5 space-y-4">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#0A0A0A] border border-white/15">
              {[
                { id: 'focal', label: 'Focal & Frame' },
                { id: 'adjust', label: 'Adjust & Filter' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setEditorTab(t.id)}
                  className={`py-2 rounded-lg text-xs font-bold transition ${
                    editorTab === t.id ? 'bg-[#D4AF37]/20 text-[#FCF6BA] border border-[#D4AF37]/50' : 'text-[#9A9386] border border-transparent'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {editorTab === 'focal' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">Focal Point &amp; Zoom</span>
                  <button type="button" onClick={resetFraming} className="text-[11px] text-[#CFC9BC] hover:text-[#F0CF6E] underline">
                    Reset Focal
                  </button>
                </div>

                {focalSliders.map((s) => (
                  <label key={s.k} className="block text-xs">
                    <span className="flex justify-between mb-1.5">
                      <span>{s.l}</span>
                      <span className="text-[#F0CF6E] font-semibold tabular-nums">{s.fmt(edits[s.k])}</span>
                    </span>
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      step={s.step}
                      value={edits[s.k]}
                      onChange={(e) => setEdits((prev) => normalizeEdits({ ...prev, [s.k]: Number(e.target.value) }))}
                      className="w-full accent-[#D4AF37] cursor-pointer"
                    />
                  </label>
                ))}

                <div className="flex gap-2 pt-1">
                  <button type="button" onClick={() => setEdits((prev) => ({ ...prev, rotate: (prev.rotate + 90) % 360 }))} className="flex-1 py-2.5 rounded-lg bg-[#0A0A0A] border border-white/15 hover:border-[#D4AF37]/50 text-xs flex items-center justify-center gap-1.5">
                    <RotateCw className="w-3.5 h-3.5" /> Rotate ({edits.rotate}°)
                  </button>
                  <button type="button" onClick={() => setEdits((prev) => ({ ...prev, flipX: !prev.flipX }))} className={`flex-1 py-2.5 rounded-lg border text-xs flex items-center justify-center gap-1.5 ${edits.flipX ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#FCF6BA]' : 'bg-[#0A0A0A] border-white/15'}`}>
                    <FlipHorizontal className="w-3.5 h-3.5" /> Flip H
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-[#0A0A0A] border border-white/10 text-[11px] text-[#9A9386] space-y-1">
                  <p className="text-[#CFC9BC] font-semibold">Quick Tip</p>
                  <p>Switch between <strong className="text-[#F0CF6E]">4:5 Card</strong> and <strong className="text-[#F0CF6E]">16:10 Banner</strong> above to verify framing. On tall or wide photos, one axis pans visibly only when cropped or zoomed above 1.00×.</p>
                </div>
              </div>
            )}

            {editorTab === 'adjust' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">Presets &amp; Tone</span>
                  <button type="button" onClick={resetAdjust} className="text-[11px] text-[#CFC9BC] hover:text-[#F0CF6E] underline">
                    Reset Adjust
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {FILTER_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setEdits((prev) => normalizeEdits({ ...prev, ...p.values, preset: p.id }))}
                      className={`py-2 rounded-lg text-xs font-semibold border ${
                        edits.preset === p.id ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#FCF6BA]' : 'border-white/15 bg-[#0A0A0A]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                {adjustSliders.map((s) => (
                  <label key={s.k} className="block text-xs">
                    <span className="flex justify-between mb-1.5">
                      <span>{s.l}</span>
                      <span className="text-[#F0CF6E] font-semibold tabular-nums">{s.fmt(edits[s.k])}</span>
                    </span>
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      step={s.step}
                      value={edits[s.k]}
                      onChange={(e) => updateAdjustSlider(s.k, e.target.value)}
                      className="w-full accent-[#D4AF37] cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-3.5 bg-[#0A0A0A] border-t border-white/15 flex justify-end gap-2">
          <button type="button" onClick={() => setEditorTarget(null)} className="px-4 py-2 text-xs text-[#CFC9BC]">Cancel</button>
          <button type="button" disabled={busy} onClick={handleSave} className="px-6 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase">
            {busy ? 'Saving...' : 'Save Photo'}
          </button>
        </div>
      </div>
    </div>
  );
};

const AdminPortalDrawer = () => {
  const {
    adminOpen,
    setAdminOpen,
    setAdminUnlocked,
    products,
    banners,
    cloudConfig,
    cloudStatus,
    upsertProduct,
    deleteProduct,
    updateProductField,
    saveBanner,
    setEditorTarget,
    testAndSyncCloud,
    exportBackupJson,
    importBackupJson,
    resetDemoCatalog,
    updatePin,
  } = useCatalog();
  const { addToast } = useStore();

  const [tab, setTab] = useState('products');
  const [projectId, setProjectId] = useState(cloudConfig.projectId || '');
  const [storageBucket, setStorageBucket] = useState(cloudConfig.storageBucket || '');
  const [apiKey, setApiKey] = useState(cloudConfig.apiKey || '');
  const [syncMsg, setSyncMsg] = useState(null);
  const [pinDraft, setPinDraft] = useState('');
  const importRef = useRef(null);

  useEffect(() => {
    setProjectId(cloudConfig.projectId || '');
    setStorageBucket(cloudConfig.storageBucket || '');
    setApiKey(cloudConfig.apiKey || '');
  }, [cloudConfig, adminOpen]);

  if (!adminOpen) return null;

  const handleAddBlankProduct = () => {
    const id = `prod_${Date.now()}`;
    upsertProduct({
      id,
      name: 'New VNTG™ Piece',
      collection: 't-shirts',
      priceNgn: 45000,
      badge: 'New Drop',
      featured: false,
      stockStatus: 'in_stock',
      hidden: false,
      description: 'Refined menswear piece crafted for identity and confidence.',
      fabric: 'Premium curated cotton',
      fitNote: 'Signature VNTG™ Fit',
      rating: 5.0,
      colors: mkColors(['Black']),
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      images: [mkImg(PHOTOS.teeBlack)],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setAdminOpen(false)} />
      <aside className="relative z-10 w-full max-w-3xl bg-[#0F0F0F] border-l border-[#D4AF37]/45 h-full flex flex-col text-[#FAF8F4]">
        <div className="px-5 py-4 bg-[#0A0A0A] border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37]">Private Backdoor</p>
            <h2 className="vntg-serif text-xl font-semibold">VNTG™ Admin Portal</h2>
          </div>
          <button type="button" onClick={() => setAdminOpen(false)}><X className="w-5 h-5" /></button>
        </div>

        <div className="px-4 pt-2 bg-[#0A0A0A] border-b border-white/15 flex gap-2 overflow-x-auto">
          {[
            { id: 'products', label: `Products (${products.length})`, icon: Layers },
            { id: 'banners', label: 'Banners & Logo', icon: Image },
            { id: 'cloud', label: 'Cloud & Backup', icon: Cloud },
            { id: 'access', label: 'Access & PIN', icon: Key },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold uppercase border-b-2 whitespace-nowrap ${
                  tab === t.id ? 'border-[#D4AF37] text-[#F0CF6E]' : 'border-transparent text-[#9A9386]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {tab === 'products' && (
            <div className="space-y-4">
              <button type="button" onClick={handleAddBlankProduct} className="px-4 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold uppercase inline-flex items-center gap-1.5">
                <Plus className="w-4 h-4" /> Add Product
              </button>
              <div className="space-y-3">
                {products.map((p) => {
                  const cover = (p.images && p.images[0]) || mkImg(PHOTOS.heroMan);
                  return (
                    <div key={p.id} className="bg-[#1A1A1A] border border-white/15 rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center gap-3">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-14 h-16 rounded-lg overflow-hidden bg-black shrink-0">
                          <SafeImage src={cover.url} edits={cover.edits} alt={p.name} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-[#D4AF37] font-bold uppercase">{p.collection}</p>
                          <p className="text-sm font-semibold truncate">{p.name}</p>
                          <p className="text-xs text-[#F0CF6E]">{formatPrice(p.priceNgn, 'NGN')}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={p.stockStatus}
                          onChange={(e) => updateProductField(p.id, { stockStatus: e.target.value }, 'Stock status updated.')}
                          className="px-2.5 py-1.5 rounded-lg bg-[#0A0A0A] border border-white/20 text-xs"
                        >
                          <option value="in_stock">In Stock</option>
                          <option value="low_stock">Low Stock</option>
                          <option value="sold_out">Sold Out</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => updateProductField(p.id, { hidden: !p.hidden }, p.hidden ? 'Product visible' : 'Product hidden')}
                          className="p-2 rounded-lg border border-white/15 text-xs"
                          title="Toggle visibility"
                        >
                          {p.hidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setEditorTarget({
                              title: `Edit Photo — ${p.name}`,
                              url: cover.url,
                              edits: cover.edits,
                              defaultAspect: 'aspect-[4/5]',
                              onSave: async (nextUrl, nextEdits) => {
                                const existing = Array.isArray(p.images) ? p.images : [];
                                const nextImgs = [mkImg(nextUrl, nextEdits), ...existing.slice(1)];
                                await updateProductField(p.id, { images: nextImgs }, 'Product photo updated!');
                              },
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F0CF6E] text-xs font-bold inline-flex items-center gap-1"
                        >
                          <Edit2 className="w-3.5 h-3.5" /> Photo
                        </button>
                        <button type="button" onClick={() => deleteProduct(p.id)} className="p-2 rounded-lg border border-red-500/30 text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'banners' && (
            <div className="grid sm:grid-cols-2 gap-4">
              {Object.keys(DEFAULT_BANNERS).map((key) => {
                const b = banners[key] || DEFAULT_BANNERS[key];
                return (
                  <div key={key} className="bg-[#1A1A1A] border border-white/15 rounded-2xl overflow-hidden">
                    <div className="aspect-[16/10] bg-black">
                      <SafeImage src={b.url} edits={b.edits} alt={b.label} />
                    </div>
                    <div className="p-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold truncate">{b.label}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditorTarget({
                            title: b.label,
                            url: b.url,
                            edits: b.edits,
                            defaultAspect: key === 'brand.logo' ? 'aspect-square' : 'aspect-[16/10]',
                            onSave: (nextUrl, nextEdits) => saveBanner(key, nextUrl, nextEdits),
                          })
                        }
                        className="px-3 py-1.5 rounded-lg vntg-btn-gold text-xs font-bold shrink-0"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'cloud' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-[#F0CF6E]">
                  {cloudStatus === 'connected' ? <Cloud className="w-4 h-4" /> : <CloudOff className="w-4 h-4" />}
                  {cloudStatus === 'connected' ? 'Connected — Live Cloud' : 'Local Preview Mode'}
                </div>
                <span className="text-xs uppercase text-[#CFC9BC]">{cloudStatus}</span>
              </div>

              <div className="space-y-3 bg-[#1A1A1A] border border-white/15 rounded-2xl p-4">
                <input type="text" value={projectId} onChange={(e) => setProjectId(e.target.value)} placeholder="Firebase projectId" className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs" />
                <input type="text" value={storageBucket} onChange={(e) => setStorageBucket(e.target.value)} placeholder="Firebase storageBucket (.appspot.com or .firebasestorage.app)" className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs" />
                <input type="text" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="Firebase apiKey" className="w-full px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs" />
                <button
                  type="button"
                  onClick={async () => {
                    const res = await testAndSyncCloud({ projectId, storageBucket, apiKey });
                    setSyncMsg(res);
                  }}
                  className="px-4 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Test Connection &amp; Sync Now
                </button>
                {syncMsg && (
                  <p className={`text-xs p-3 rounded-xl border ${syncMsg.ok ? 'bg-emerald-950/60 border-emerald-400 text-emerald-200' : 'bg-red-950/60 border-red-400 text-red-200'}`}>
                    {syncMsg.message}
                  </p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <button type="button" onClick={exportBackupJson} className="py-3 rounded-xl border border-[#D4AF37]/60 text-[#F0CF6E] text-xs font-bold inline-flex items-center justify-center gap-1.5">
                  <Download className="w-4 h-4" /> Export Full Store Backup JSON
                </button>
                <div>
                  <input ref={importRef} type="file" accept="application/json" className="hidden" onChange={(e) => {
                    const f = e.target.files[0];
                    if (f) {
                      const r = new FileReader();
                      r.onload = () => importBackupJson(String(r.result));
                      r.readAsText(f);
                    }
                    e.target.value = '';
                  }} />
                  <button type="button" onClick={() => importRef.current && importRef.current.click()} className="w-full py-3 rounded-xl border border-[#D4AF37] text-[#F0CF6E] text-xs font-bold inline-flex items-center justify-center gap-1.5">
                    <Upload className="w-4 h-4" /> Import Backup JSON
                  </button>
                </div>
              </div>

              <button type="button" onClick={resetDemoCatalog} className="px-4 py-2.5 rounded-xl border border-red-500/40 text-red-300 text-xs font-bold">
                Reset Demo Catalog
              </button>
            </div>
          )}

          {tab === 'access' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#1A1A1A] border border-white/15 space-y-2 text-xs">
                <p className="font-bold text-[#F0CF6E]">Secret Admin Entry</p>
                <p className="text-[#CFC9BC]">Use <code>#admin</code>, <code>Ctrl + Shift + A</code> / <code>Alt + Shift + A</code>, or tap the footer copyright 5 times.</p>
                <button
                  type="button"
                  onClick={async () => {
                    await safeCopyText(`${window.location.origin}${window.location.pathname}#admin`);
                    addToast('Private #admin URL copied!');
                  }}
                  className="px-3 py-2 rounded-lg border border-[#D4AF37]/60 text-[#F0CF6E] font-bold inline-flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" /> Copy #admin URL
                </button>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (updatePin(pinDraft)) setPinDraft('');
                }}
                className="flex gap-2"
              >
                <input type="password" value={pinDraft} onChange={(e) => setPinDraft(e.target.value)} placeholder="New PIN (min 4 chars)" className="flex-1 px-3 py-2.5 rounded-xl bg-[#0A0A0A] border border-white/15 text-xs" />
                <button type="submit" className="px-4 py-2.5 rounded-xl vntg-btn-gold text-xs font-bold">Update PIN</button>
              </form>
              <button
                type="button"
                onClick={() => {
                  setAdminUnlocked(false);
                  setAdminOpen(false);
                  addToast('Signed out of Admin.');
                }}
                className="px-4 py-2.5 rounded-xl border border-white/20 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          )}
        </div>
      </aside>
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
          className={`px-4 py-3 rounded-xl text-xs font-semibold shadow-2xl border ${
            t.tone === 'error'
              ? 'bg-red-950 border-red-400 text-red-100'
              : t.tone === 'muted'
              ? 'bg-[#1A1A1A] border-white/20 text-[#FAF8F4]'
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
   13. MAIN SHELL & ROOT EXPORT
============================================================================ */
const StoreShell = () => {
  const { openBackdoor } = useCatalog();
  const [route, setRoute] = useState('home');
  const [routeParams, setRouteParams] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const checkHash = () => {
      try {
        const hash = (window.location.hash || '').toLowerCase();
        const q = new URLSearchParams(window.location.search || '');
        if (['#admin', '#backdoor', '#cms'].includes(hash) || q.get('admin') === '1') {
          openBackdoor();
        }
      } catch (e) {
        // Ignore restricted URL error
      }
    };
    const onKey = (e) => {
      const k = String(e.key || '').toLowerCase();
      if (((e.ctrlKey || e.metaKey || e.altKey) && e.shiftKey) && k === 'a') {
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

  const navigate = useCallback((nextRoute, params = {}) => {
    setRoute(nextRoute);
    setRouteParams(params);
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      // Ignore
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#0F0F0F] vntg-sans">
      <AnnouncementTicker />
      <Header route={route} navigate={navigate} onOpenCart={() => setCartOpen(true)} onOpenMenu={() => setMenuOpen(true)} />
      <main className="flex-1">
        {route === 'home' && <HomePage navigate={navigate} onOpenCart={() => setCartOpen(true)} />}
        {route === 'shop' && <ShopPage navigate={navigate} initialParams={routeParams} onOpenCart={() => setCartOpen(true)} />}
        {route === 'collections' && <CollectionsPage navigate={navigate} />}
        {route === 'product' && <ProductDetailPage productId={routeParams.id} navigate={navigate} onOpenCart={() => setCartOpen(true)} />}
        {route === 'about' && <AboutPage navigate={navigate} />}
        {route === 'contact' && <ContactPage />}
        {route === 'cart' && <CartPage navigate={navigate} />}
        {route === 'checkout' && <CheckoutPage navigate={navigate} />}
      </main>
      <Footer navigate={navigate} />
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-30 px-4 py-3 rounded-full bg-[#0A0A0A] border border-[#D4AF37] text-[#FCF6BA] shadow-2xl hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} navigate={navigate} route={route} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} navigate={navigate} />
      <PinModal />
      <AdminPortalDrawer />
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
        .vntg-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        .vntg-sans { font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; }
        .vntg-gold-bg { background: linear-gradient(135deg, #BF953F 0%, #FCF6BA 35%, #D4AF37 65%, #AA771C 100%); }
        .vntg-gold-text { background: linear-gradient(135deg, #BF953F 0%, #FCF6BA 35%, #D4AF37 65%, #B38728 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .vntg-btn-gold { background: linear-gradient(135deg, #BF953F 0%, #FCF6BA 35%, #D4AF37 65%, #AA771C 100%); color: #0A0A0A; transition: filter 0.2s ease, transform 0.2s ease; }
        .vntg-btn-gold:hover { filter: brightness(1.06); }
        .vntg-btn-gold:active { transform: scale(0.98); }
        @keyframes vntgMarquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .vntg-marquee { width: max-content; animation: vntgMarquee 28s linear infinite; }
        @keyframes vntgKenBurns { 0% { transform: scale(1.0); } 50% { transform: scale(1.06); } 100% { transform: scale(1.0); } }
        .vntg-kenburns { animation: vntgKenBurns 22s ease-in-out infinite; }
      `}</style>
      <StoreProvider>
        <CatalogProvider>
          <StoreShell />
        </CatalogProvider>
      </StoreProvider>
    </StoreErrorBoundary>
  );
}
