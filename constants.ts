import { Category, Product, Translation } from './types';

export const CATEGORIES: Category[] = [
  { 
    id: 'milk_dairy', 
    name: 'Milk & Dairy', 
    nameTa: 'பால் & பால் பொருட்கள்',
    thumbnail: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&auto=format&fit=crop'
  },
  { 
    id: 'meat_poultry', 
    name: 'Meat & Poultry', 
    nameTa: 'இறைச்சி & கோழி',
    thumbnail: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&auto=format&fit=crop'
  },
  { 
    id: 'vegetables', 
    name: 'Fresh Vegetables', 
    nameTa: 'புதிய காய்கறிகள்',
    thumbnail: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400&auto=format&fit=crop'
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'cow_milk',
    categoryId: 'milk_dairy',
    name: 'Cow Milk',
    nameTa: 'பசு பால்',
    unit: 'liter',
    price: 52,
    minOrder: 1,
    maxOrder: 10,
    available: true,
    thumbnail: 'https://images.unsplash.com/photo-1528750997573-59b8b6dd580c?w=400&auto=format&fit=crop'
  },
  {
    id: 'buffalo_milk',
    categoryId: 'milk_dairy',
    name: 'Buffalo Milk',
    nameTa: 'எருமை பால்',
    unit: 'liter',
    price: 60,
    minOrder: 1,
    maxOrder: 10,
    available: true,
    thumbnail: 'https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=400&auto=format&fit=crop'
  },
  {
    id: 'chicken',
    categoryId: 'meat_poultry',
    name: 'Chicken',
    nameTa: 'சிக்கன்',
    unit: 'kg',
    price: 220,
    minOrder: 0.5,
    maxOrder: 5,
    available: true,
    options: ['with_skin', 'without_skin'],
    thumbnail: 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?w=400&auto=format&fit=crop'
  },
  {
    id: 'mutton',
    categoryId: 'meat_poultry',
    name: 'Mutton',
    nameTa: 'மட்டன்',
    unit: 'kg',
    price: 780,
    minOrder: 0.5,
    maxOrder: 5,
    available: true,
    thumbnail: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?w=400&auto=format&fit=crop'
  },
  {
    id: 'beef',
    categoryId: 'meat_poultry',
    name: 'Beef',
    nameTa: 'மாட்டிறைச்சி',
    unit: 'kg',
    price: 420,
    minOrder: 0.5,
    maxOrder: 5,
    available: true,
    thumbnail: 'https://images.unsplash.com/photo-1613454320434-c36ae3759a22?w=400&auto=format&fit=crop'
  },
  {
    id: 'tomato',
    categoryId: 'vegetables',
    name: 'Tomato',
    nameTa: 'தக்காளி',
    unit: 'kg',
    price: 28,
    minOrder: 0.5,
    maxOrder: 10,
    available: true,
    thumbnail: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&auto=format&fit=crop'
  },
  {
    id: 'onion',
    categoryId: 'vegetables',
    name: 'Onion',
    nameTa: 'வெங்காயம்',
    unit: 'kg',
    price: 32,
    minOrder: 0.5,
    maxOrder: 10,
    available: true,
    thumbnail: 'https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?w=400&auto=format&fit=crop'
  },
  {
    id: 'carrot',
    categoryId: 'vegetables',
    name: 'Carrot',
    nameTa: 'கேரட்',
    unit: 'kg',
    price: 45,
    minOrder: 0.5,
    maxOrder: 10,
    available: true,
    thumbnail: 'https://images.unsplash.com/photo-1590868309235-ea34bed07058?w=400&auto=format&fit=crop'
  },
  {
    id: 'potato',
    categoryId: 'vegetables',
    name: 'Potato',
    nameTa: 'உருளைக்கிழங்கு',
    unit: 'kg',
    price: 30,
    minOrder: 0.5,
    maxOrder: 10,
    available: true,
    thumbnail: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&auto=format&fit=crop'
  }
];

export const TRANSLATIONS: Translation = {
  app_name: { en: 'KG Entrepreneurs', ta: 'கேஜி தொழில்முனைவோர்' },
  search_placeholder: { en: 'Search for fresh food...', ta: 'புதிய உணவை தேடுங்கள்...' },
  cart: { en: 'Cart', ta: 'கூடை' },
  total: { en: 'Total', ta: 'மொத்தம்' },
  subtotal: { en: 'Subtotal', ta: 'கூட்டுத்தொகை' },
  delivery_fee: { en: 'Delivery Fee', ta: 'டெலிவரி கட்டணம்' },
  free: { en: 'Free', ta: 'இலவசம்' },
  checkout: { en: 'Checkout', ta: 'செக் அவுட்' },
  add: { en: 'Add', ta: 'சேர்' },
  out_of_stock: { en: 'Out of Stock', ta: 'இருப்பில் இல்லை' },
  admin_panel: { en: 'Admin Panel', ta: 'நிர்வாகி பலகம்' },
  back_to_shop: { en: 'Back to Shop', ta: 'கடைக்கு திரும்பு' },
  price_update: { en: 'Update Price', ta: 'விலையை புதுப்பிக்கவும்' },
  available: { en: 'Available', ta: 'கிடைக்கிறது' },
  save_changes: { en: 'Save Changes', ta: 'மாற்றங்களை சேமி' },
  payment_method: { en: 'Payment Method', ta: 'பணம் செலுத்தும் முறை' },
  place_order: { en: 'Place Order', ta: 'ஆர்டர் செய்யுங்கள்' },
  order_success: { en: 'Order Placed Successfully!', ta: 'ஆர்டர் வெற்றிகரமாக வைக்கப்பட்டது!' },
  order_id: { en: 'Order ID', ta: 'ஆர்டர் எண்' },
  thank_you: { en: 'Thank you for shopping with us.', ta: 'எங்களுடன் ஷாப்பிங் செய்ததற்கு நன்றி.' },
  admin_welcome: { en: 'Welcome, Kalanithi', ta: 'வரவேற்கிறோம், கலாநிதி' },
  sales_report: { en: 'Sales Report', ta: 'விற்பனை அறிக்கை' },
  daily_sales: { en: 'Daily Sales', ta: 'தினசரி விற்பனை' },
  items: { en: 'items', ta: 'பொருட்கள்' },
  empty_cart: { en: 'Your cart is empty', ta: 'உங்கள் கூடை காலியாக உள்ளது' },
  min_order: { en: 'Min Order', ta: 'குறைந்தபட்ச ஆர்டர்' },
  max_order: { en: 'Max Order', ta: 'அதிகபட்ச ஆர்டர்' },
  delivery_note: { en: 'Free delivery above ₹500', ta: '₹500க்கு மேல் இலவச டெலிவரி' }
};