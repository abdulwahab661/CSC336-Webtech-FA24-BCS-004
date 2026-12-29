require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// P = (N mod 5) + 8 = (4 mod 5) + 8 = 12 products (FA24-BCS-004)
const products = [
  {
    name: 'Wireless Earbuds',
    price: 4999,
    category: 'Audio',
    image: '/images/earbuds.jpg',
    description:
      'Comfortable wireless earbuds with clear sound and a long battery life. Comes with a compact charging case for all-day use.',
    stock: 15,
  },
  {
    name: 'Bluetooth Speaker',
    price: 6499,
    category: 'Audio',
    image: '/images/speaker.jpg',
    description:
      'Portable Bluetooth speaker with deep bass, crisp vocals, and 12 hours of wireless playback.',
    stock: 12,
  },
  {
    name: 'Studio Neckband Earphones',
    price: 2799,
    category: 'Audio',
    image: '/images/earbuds.jpg',
    description:
      'Lightweight neckband earphones designed for commuters with balanced audio and quick magnetic snap.',
    stock: 0,
  },
  {
    name: 'Smart Watch Pro',
    price: 8999,
    category: 'Wearables & Power',
    image: '/images/smartwatch.jpg',
    description:
      'Modern smartwatch with heart-rate tracking, step counter, sleep monitoring, and notification alerts.',
    stock: 10,
  },
  {
    name: 'Power Bank 10000mAh',
    price: 3499,
    category: 'Wearables & Power',
    image: '/images/powerbank.jpg',
    description:
      'Slim 10000mAh power bank with dual USB output ports to keep your phone charged on the go.',
    stock: 18,
  },
  {
    name: 'Fast Charge Power Bank 20000mAh',
    price: 5999,
    category: 'Wearables & Power',
    image: '/images/powerbank.jpg',
    description:
      'High-capacity 20000mAh power bank with fast-charge USB-C input and output for phones and tablets.',
    stock: 4,
  },
  {
    name: 'Mechanical Keyboard',
    price: 7999,
    category: 'Peripherals',
    image: '/images/keyboard.jpg',
    description:
      'Tactile mechanical keyboard with durable keycaps, backlit keys, and responsive switches for work and gaming.',
    stock: 8,
  },
  {
    name: 'Gaming Mouse',
    price: 2999,
    category: 'Peripherals',
    image: '/images/mouse.jpg',
    description:
      'Ergonomic gaming mouse with adjustable DPI sensor, programmable buttons, and braided cable.',
    stock: 20,
  },
  {
    name: 'Wireless Silent Mouse',
    price: 1899,
    category: 'Peripherals',
    image: '/images/mouse.jpg',
    description:
      'Quiet-click wireless optical mouse ideal for study, office work, and travel.',
    stock: 14,
  },
  {
    name: 'HD Webcam 1080p',
    price: 5499,
    category: 'Computer Accessories',
    image: '/images/webcam.jpg',
    description:
      'Full HD 1080p webcam with built-in noise-reducing microphone for video calls and online classes.',
    stock: 11,
  },
  {
    name: '7-in-1 USB-C Hub',
    price: 3999,
    category: 'Computer Accessories',
    image: '/images/usbhub.jpg',
    description:
      'Compact USB-C hub featuring HDMI output, USB 3.0 ports, SD card reader, and pass-through charging.',
    stock: 9,
  },
  {
    name: 'Compact USB-C OTG Adapter',
    price: 300,
    category: 'Computer Accessories',
    image: '/images/usbhub.jpg',
    description:
      'Pocket-sized USB-C to USB-A OTG adapter for connecting flash drives and accessories to phones or laptops.',
    stock: 25,
  },
];

async function seedDatabase() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('Error: MONGO_URI is not defined in .env');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    const inserted = await Product.insertMany(products);
    console.log(`Seed complete: deleted old products and inserted ${inserted.length} products.`);
  } catch (err) {
    console.error('Failed to connect or seed MongoDB:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
