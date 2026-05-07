export const products = [
  // Laptops
  { id: 1, name: 'HP Pavilion 15 Core i7', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800', price: 95000, oldPrice: 105000, rating: 4.5, reviews: 124, discount: 10, category: 'Laptops', brand: 'HP' },
  { id: 2, name: 'MacBook Air M2 13"', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800', price: 155000, oldPrice: 170000, rating: 4.9, reviews: 512, discount: 9, category: 'Laptops', brand: 'Apple' },
  { id: 3, name: 'Dell XPS 13 OLED', image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800', price: 185000, oldPrice: null, rating: 4.8, reviews: 89, discount: null, category: 'Laptops', brand: 'Dell' },
  { id: 4, name: 'Lenovo ThinkPad X1 Carbon', image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=800', price: 210000, oldPrice: 230000, rating: 4.7, reviews: 45, discount: 9, category: 'Laptops', brand: 'Lenovo' },
  
  // Desktops & All-In-One
  { id: 5, name: 'HP 24" All-in-One PC', image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=800', price: 85000, oldPrice: 95000, rating: 4.3, reviews: 67, discount: 11, category: 'All-In-One Pc', brand: 'HP' },
  { id: 6, name: 'Apple iMac 24" M3', image: 'https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&q=80&w=800', price: 245000, oldPrice: null, rating: 4.9, reviews: 156, discount: null, category: 'All-In-One Pc', brand: 'Apple' },
  { id: 7, name: 'Dell OptiPlex 7010 Micro', image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=800', price: 78000, oldPrice: 85000, rating: 4.6, reviews: 34, discount: 8, category: 'Desktops', brand: 'Dell' },
  
  // Printers & Scanners
  { id: 8, name: 'Epson EcoTank L3250 WiFi', image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=800', price: 28500, oldPrice: 32000, rating: 4.7, reviews: 210, discount: 11, category: 'Printers', brand: 'Epson' },
  { id: 9, name: 'HP LaserJet Pro M404dn', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800', price: 42000, oldPrice: 48000, rating: 4.5, reviews: 88, discount: 13, category: 'Printers', brand: 'HP' },
  { id: 10, name: 'Canon imageFORMULA P-215II Scanner', image: 'https://images.unsplash.com/photo-1626606041178-5776d546f663?auto=format&fit=crop&q=80&w=800', price: 35000, oldPrice: null, rating: 4.2, reviews: 23, discount: null, category: 'Scanners', brand: 'Canon' },
  
  // Projectors
  { id: 11, name: 'Epson EB-X06 XGA Projector', image: 'https://images.unsplash.com/photo-1535016120720-40c646be8960?auto=format&fit=crop&q=80&w=800', price: 58000, oldPrice: 65000, rating: 4.6, reviews: 112, discount: 11, category: 'Projectors', brand: 'Epson' },
  { id: 12, name: 'Sony VPL-XW5000ES 4K Laser', image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&q=80&w=800', price: 850000, oldPrice: 950000, rating: 5.0, reviews: 12, discount: 11, category: 'Projectors', brand: 'Sony' },
  
  // UPS & Power
  { id: 13, name: 'APC Back-UPS 650VA', image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=800', price: 12500, oldPrice: 15000, rating: 4.4, reviews: 95, discount: 17, category: 'UPS & Power Backup', brand: 'APC' },
  { id: 14, name: 'Mecacer 2000VA UPS', image: 'https://images.unsplash.com/photo-1580236174822-2457ed513e47?auto=format&fit=crop&q=80&w=800', price: 32000, oldPrice: 35000, rating: 4.1, reviews: 28, discount: 9, category: 'UPS & Power Backup', brand: 'Mecacer' },
  
  // Monitors
  { id: 15, name: 'Samsung 27" Odyssey G5 Curved', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=800', price: 45000, oldPrice: 52000, rating: 4.7, reviews: 143, discount: 13, category: 'Monitors', brand: 'Samsung' },
  { id: 16, name: 'Dell UltraSharp 32" 4K', image: 'https://images.unsplash.com/photo-1551645120-d70bfe8d9817?auto=format&fit=crop&q=80&w=800', price: 125000, oldPrice: null, rating: 4.8, reviews: 56, discount: null, category: 'Monitors', brand: 'Dell' },
  
  // Cameras
  { id: 17, name: 'Canon EOS R6 Mark II', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800', price: 380000, oldPrice: 420000, rating: 4.9, reviews: 41, discount: 10, category: 'Digital Camera', brand: 'Canon' },
  { id: 18, name: 'Sony Alpha a7 IV', image: 'https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?auto=format&fit=crop&q=80&w=800', price: 350000, oldPrice: null, rating: 4.8, reviews: 72, discount: null, category: 'Digital Camera', brand: 'Sony' },
  
  // Accessories & Consumables
  { id: 19, name: 'Logitech MX Master 3S Mouse', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=800', price: 15500, oldPrice: 18000, rating: 4.9, reviews: 234, discount: 14, category: 'Accessories', brand: 'Logitech' },
  { id: 20, name: 'HP 652 Black/Color Ink Combo', image: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?auto=format&fit=crop&q=80&w=800', price: 4500, oldPrice: 5500, rating: 4.3, reviews: 567, discount: 18, category: 'Consumables', brand: 'HP' },
  { id: 21, name: 'SanDisk 1TB Extreme Portable SSD', image: 'https://images.unsplash.com/photo-1597740985671-2a8a3b80ec04?auto=format&fit=crop&q=80&w=800', price: 18000, oldPrice: 22000, rating: 4.7, reviews: 890, discount: 18, category: 'Accessories', brand: 'SanDisk' },
  { id: 22, name: 'Epson 103 EcoTank Ink Bottle', image: 'https://images.unsplash.com/photo-1626606041178-5776d546f663?auto=format&fit=crop&q=80&w=800', price: 1500, oldPrice: 1800, rating: 4.8, reviews: 1200, discount: 17, category: 'Consumables', brand: 'Epson' },
  { id: 23, name: 'Logitech K120 Wired Keyboard', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83bac1?auto=format&fit=crop&q=80&w=800', price: 2500, oldPrice: null, rating: 4.4, reviews: 456, discount: null, category: 'Accessories', brand: 'Logitech' },
  { id: 24, name: 'Dell Pro Wireless Headset', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800', price: 12000, oldPrice: 15000, rating: 4.5, reviews: 34, discount: 20, category: 'Accessories', brand: 'Dell' },
  { id: 25, name: 'Laptop Privacy Filter 14"', image: 'https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=800', price: 3500, oldPrice: 4500, rating: 4.0, reviews: 12, discount: 22, category: 'Accessories', brand: 'Generic' }
];
