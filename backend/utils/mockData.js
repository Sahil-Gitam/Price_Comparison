/**
 * Mock Data Service
 * Provides realistic mock product data for development/demo.
 * In production, replace fetchFromAmazon/fetchFromFlipkart with real API calls.
 */

const mockProducts = {
  // Electronics
  'iphone': [
    { platform: 'amazon', name: 'Apple iPhone 15 (128GB) - Black', price: 79900, originalPrice: 89900, rating: 4.6, reviewCount: 12453, image: 'https://images.unsplash.com/photo-1696426056040-1f7b84e4be35?w=300', url: 'https://amazon.in/dp/iphone15', brand: 'Apple', category: 'Smartphones' },
    { platform: 'flipkart', name: 'Apple iPhone 15 128GB Midnight', price: 78999, originalPrice: 89900, rating: 4.5, reviewCount: 8932, image: 'https://images.unsplash.com/photo-1696426056040-1f7b84e4be35?w=300', url: 'https://flipkart.com/iphone15', brand: 'Apple', category: 'Smartphones' },
    { platform: 'croma', name: 'Apple iPhone 15 128GB - Black', price: 80000, originalPrice: 89900, rating: 4.4, reviewCount: 2341, image: 'https://images.unsplash.com/photo-1696426056040-1f7b84e4be35?w=300', url: 'https://croma.com/iphone15', brand: 'Apple', category: 'Smartphones' },
    { platform: 'reliance', name: 'Apple iPhone 15 128GB Black', price: 77999, originalPrice: 89900, rating: 4.3, reviewCount: 1234, image: 'https://images.unsplash.com/photo-1696426056040-1f7b84e4be35?w=300', url: 'https://reliancedigital.in/iphone15', brand: 'Apple', category: 'Smartphones' },
  ],
  'samsung galaxy': [
    { platform: 'amazon', name: 'Samsung Galaxy S24 Ultra 256GB Titanium Black', price: 124999, originalPrice: 134999, rating: 4.7, reviewCount: 8765, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300', url: 'https://amazon.in/dp/s24ultra', brand: 'Samsung', category: 'Smartphones' },
    { platform: 'flipkart', name: 'Samsung Galaxy S24 Ultra 256GB', price: 122999, originalPrice: 134999, rating: 4.6, reviewCount: 6543, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300', url: 'https://flipkart.com/s24ultra', brand: 'Samsung', category: 'Smartphones' },
    { platform: 'snapdeal', name: 'Samsung Galaxy S24 Ultra 256GB Titanium', price: 119999, originalPrice: 134999, rating: 4.4, reviewCount: 1234, image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300', url: 'https://snapdeal.com/s24ultra', brand: 'Samsung', category: 'Smartphones' },
  ],
  'laptop': [
    { platform: 'amazon', name: 'Dell XPS 15 Intel Core i7, 16GB RAM, 512GB SSD', price: 129990, originalPrice: 149990, rating: 4.5, reviewCount: 5432, image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300', url: 'https://amazon.in/dp/dellxps15', brand: 'Dell', category: 'Laptops' },
    { platform: 'flipkart', name: 'HP Pavilion 15 Intel Core i5, 16GB, 512GB', price: 69990, originalPrice: 79990, rating: 4.3, reviewCount: 7654, image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300', url: 'https://flipkart.com/hp-pavilion', brand: 'HP', category: 'Laptops' },
    { platform: 'croma', name: 'Lenovo IdeaPad Slim 5 AMD Ryzen 5, 16GB, 512GB', price: 61990, originalPrice: 72990, rating: 4.4, reviewCount: 3421, image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300', url: 'https://croma.com/lenovo-slim5', brand: 'Lenovo', category: 'Laptops' },
    { platform: 'snapdeal', name: 'Asus VivoBook 15 Intel Core i3, 8GB, 256GB', price: 42990, originalPrice: 49990, rating: 4.1, reviewCount: 2143, image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300', url: 'https://snapdeal.com/asus-vivobook', brand: 'Asus', category: 'Laptops' },
  ],
  'headphones': [
    { platform: 'amazon', name: 'Sony WH-1000XM5 Wireless Noise Cancelling', price: 26990, originalPrice: 34990, rating: 4.8, reviewCount: 23456, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300', url: 'https://amazon.in/dp/sonyxm5', brand: 'Sony', category: 'Headphones' },
    { platform: 'flipkart', name: 'Sony WH-1000XM5 Over-Ear Noise Cancelling', price: 25990, originalPrice: 34990, rating: 4.7, reviewCount: 15678, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300', url: 'https://flipkart.com/sonyxm5', brand: 'Sony', category: 'Headphones' },
    { platform: 'croma', name: 'Bose QuietComfort 45 Wireless Headphones', price: 29900, originalPrice: 35900, rating: 4.6, reviewCount: 8765, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300', url: 'https://croma.com/bose-qc45', brand: 'Bose', category: 'Headphones' },
    { platform: 'snapdeal', name: 'JBL Tune 760NC Wireless Headphones', price: 5999, originalPrice: 9999, rating: 4.2, reviewCount: 12345, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300', url: 'https://snapdeal.com/jbl-tune760', brand: 'JBL', category: 'Headphones' },
  ],
  'tv': [
    { platform: 'amazon', name: 'Samsung 55" 4K Ultra HD Smart QLED TV', price: 69990, originalPrice: 94990, rating: 4.5, reviewCount: 8923, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300', url: 'https://amazon.in/dp/samsung-qled55', brand: 'Samsung', category: 'TVs' },
    { platform: 'flipkart', name: 'LG 55" 4K OLED evo Smart TV', price: 89990, originalPrice: 119990, rating: 4.7, reviewCount: 5432, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300', url: 'https://flipkart.com/lg-oled55', brand: 'LG', category: 'TVs' },
    { platform: 'croma', name: 'Sony 55" Bravia XR 4K OLED Smart TV', price: 134990, originalPrice: 159990, rating: 4.8, reviewCount: 3241, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300', url: 'https://croma.com/sony-bravia55', brand: 'Sony', category: 'TVs' },
    { platform: 'reliance', name: 'Mi 55" 4K Ultra HD Smart Android TV', price: 39999, originalPrice: 54999, rating: 4.3, reviewCount: 15678, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300', url: 'https://reliancedigital.in/mi-55', brand: 'Mi', category: 'TVs' },
  ],
  'refrigerator': [
    { platform: 'amazon', name: 'LG 516L Side-by-Side Refrigerator Inverter', price: 69990, originalPrice: 84990, rating: 4.4, reviewCount: 4532, image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=300', url: 'https://amazon.in/dp/lg-sidebyside', brand: 'LG', category: 'Refrigerators' },
    { platform: 'flipkart', name: 'Samsung 653L French Door Refrigerator', price: 79990, originalPrice: 99990, rating: 4.5, reviewCount: 3210, image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=300', url: 'https://flipkart.com/samsung-frenchdoor', brand: 'Samsung', category: 'Refrigerators' },
    { platform: 'croma', name: 'Whirlpool 265L 3-Star Frost-Free Refrigerator', price: 31990, originalPrice: 39990, rating: 4.2, reviewCount: 6754, image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=300', url: 'https://croma.com/whirlpool-265l', brand: 'Whirlpool', category: 'Refrigerators' },
  ],
  'washing machine': [
    { platform: 'amazon', name: 'Samsung 8Kg 5 Star Inverter Fully Automatic', price: 42990, originalPrice: 54990, rating: 4.4, reviewCount: 8765, image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=300', url: 'https://amazon.in/dp/samsung-wm8', brand: 'Samsung', category: 'Washing Machines' },
    { platform: 'flipkart', name: 'LG 7Kg 5 Star AI Direct Drive Fully Automatic', price: 38990, originalPrice: 48990, rating: 4.5, reviewCount: 6543, image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=300', url: 'https://flipkart.com/lg-7kg', brand: 'LG', category: 'Washing Machines' },
    { platform: 'snapdeal', name: 'Whirlpool 6.5Kg 5 Star Fully Automatic', price: 22490, originalPrice: 29990, rating: 4.1, reviewCount: 4321, image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=300', url: 'https://snapdeal.com/whirlpool-6.5kg', brand: 'Whirlpool', category: 'Washing Machines' },
  ],
  'smartwatch': [
    { platform: 'amazon', name: 'Apple Watch Series 9 GPS 45mm Midnight', price: 44900, originalPrice: 49900, rating: 4.7, reviewCount: 9876, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300', url: 'https://amazon.in/dp/applewatch9', brand: 'Apple', category: 'Smartwatches' },
    { platform: 'flipkart', name: 'Samsung Galaxy Watch 6 Classic 47mm', price: 34999, originalPrice: 44999, rating: 4.5, reviewCount: 5432, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300', url: 'https://flipkart.com/galaxywatch6', brand: 'Samsung', category: 'Smartwatches' },
    { platform: 'amazon', name: 'boAt Lunar Connect Smartwatch with BT Calling', price: 1999, originalPrice: 5999, rating: 4.2, reviewCount: 34567, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300', url: 'https://amazon.in/dp/boat-lunar', brand: 'boAt', category: 'Smartwatches' },
    { platform: 'snapdeal', name: 'Noise ColorFit Pro 4 Smartwatch', price: 1799, originalPrice: 6999, rating: 4.1, reviewCount: 23456, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300', url: 'https://snapdeal.com/noise-colorfit', brand: 'Noise', category: 'Smartwatches' },
  ],
};

const trendingQueries = [
  { query: 'iPhone 15', searchCount: 4521, category: 'Smartphones' },
  { query: 'Samsung Galaxy S24', searchCount: 3876, category: 'Smartphones' },
  { query: 'Sony WH-1000XM5', searchCount: 2943, category: 'Headphones' },
  { query: 'Dell XPS Laptop', searchCount: 2671, category: 'Laptops' },
  { query: 'Samsung 4K TV', searchCount: 2234, category: 'TVs' },
  { query: 'Apple Watch', searchCount: 1987, category: 'Smartwatches' },
  { query: 'LG Refrigerator', searchCount: 1654, category: 'Refrigerators' },
  { query: 'OnePlus 12', searchCount: 1432, category: 'Smartphones' },
];

const suggestions = [
  'iPhone 15', 'Samsung Galaxy S24', 'Sony Headphones', 'Dell Laptop',
  'HP Laptop', 'Samsung TV', 'LG Refrigerator', 'Apple Watch',
  'boAt Earbuds', 'OnePlus 12', 'Washing Machine', 'Air Conditioner',
  'iPad', 'MacBook Pro', 'Google Pixel 8', 'Nothing Phone 2',
];

module.exports = { mockProducts, trendingQueries, suggestions };
