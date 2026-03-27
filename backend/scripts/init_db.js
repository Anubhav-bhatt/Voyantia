require('dotenv').config();
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const pool = require('../config/db');

const initDb = async () => {
  try {
    // Create Categories Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        label VARCHAR(100),
        icon VARCHAR(50),
        color TEXT
      );
    `);

    // Create Trips Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS trips (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        subtitle VARCHAR(255),
        tagline TEXT,
        hero_image TEXT,
        rating DECIMAL(3, 1),
        reviews INTEGER DEFAULT 0,
        duration VARCHAR(100),
        group_size VARCHAR(100),
        difficulty VARCHAR(50),
        price VARCHAR(50),
        original_price VARCHAR(50),
        category VARCHAR(100),
        country VARCHAR(100),
        overview TEXT,
        itinerary JSONB,
        inclusions TEXT[],
        exclusions TEXT[],
        batches JSONB,
        gallery TEXT[]
      );
    `);

    console.log('✅ Trips table created or already exists');

    const categories = [
      { label: 'Honeymoon', icon: '👩‍❤️‍👨', color: 'bg-rose-50 text-rose-500 border-rose-100' },
      { label: 'Nightlife', icon: '💃', color: 'bg-indigo-50 text-indigo-500 border-indigo-100' },
      { label: 'Adventure', icon: '🧗', color: 'bg-orange-50 text-orange-600 border-orange-100' },
      { label: 'Beach', icon: '🏖️', color: 'bg-blue-50 text-blue-500 border-blue-100' },
      { label: 'Shopping', icon: '🛍️', color: 'bg-purple-50 text-purple-500 border-purple-100' },
      { label: 'Spiritual', icon: '🕉️', color: 'bg-amber-50 text-amber-600 border-amber-100' },
    ];

    for (const cat of categories) {
      await pool.query(
        'INSERT INTO categories (label, icon, color) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING',
        [cat.label, cat.icon, cat.color]
      );
    }
    console.log('✅ Categories seeded');

    const seedTrips = [
      {
        id: 'bali',
        title: 'Bali, Indonesia',
        subtitle: 'Tropical Paradise',
        category: 'Beach',
        country: 'Indonesia',
        tagline: 'Experience the magic of the Island of Gods',
        hero_image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
        rating: 4.9,
        reviews: 412,
        duration: '7 Days / 6 Nights',
        group_size: '12-18 people',
        difficulty: 'Easy',
        price: '₹84,999',
        original_price: '₹1,05,000',
        overview: 'Discover the enchanting island of Bali...',
        itinerary: JSON.stringify([{ day: 1, title: 'Arrival', description: 'Seminyak vibes...' }]),
        inclusions: ['4-star resort', 'Airport transfers'],
        exclusions: ['Visa'],
        batches: JSON.stringify([{ id: 1, date: 'Apr 2026', slots: 6, price: '₹84,999', status: 'available' }]),
        gallery: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4']
      },
      {
        id: 'paris',
        title: 'Paris, France',
        subtitle: 'City of Love',
        category: 'Honeymoon',
        country: 'France',
        tagline: 'Romance and art in the heart of Europe',
        hero_image: 'https://images.unsplash.com/photo-1502602898657-3e917247a183',
        rating: 4.8,
        reviews: 586,
        duration: '5 Days / 4 Nights',
        group_size: '10-15 people',
        difficulty: 'Easy',
        price: '₹1,24,999',
        original_price: '₹1,50,000',
        overview: 'Experience the magic of the Eiffel Tower...',
        itinerary: JSON.stringify([{ day: 1, title: 'Check-in', description: 'Seine Cruise...' }]),
        inclusions: ['Boutique hotel', 'Museum pass'],
        exclusions: ['Lunch'],
        batches: JSON.stringify([{ id: 1, date: 'May 2026', slots: 10, price: '₹1,24,999', status: 'available' }]),
        gallery: ['https://images.unsplash.com/photo-1502602898657-3e917247a183']
      },
      {
        id: 'japan-cherry',
        title: 'Japan Cherry Blossom',
        subtitle: 'Sakura Season',
        category: 'Spiritual',
        country: 'Japan',
        tagline: 'Witness Japan\'s most magical season',
        hero_image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e',
        rating: 4.9,
        reviews: 328,
        duration: '7 Days / 6 Nights',
        group_size: '12-18 people',
        difficulty: 'Moderate',
        price: '₹1,49,999',
        original_price: '₹1,85,000',
        overview: 'Explore Tokyo and Kyoto...',
        itinerary: JSON.stringify([{ day: 1, title: 'Tokyo', description: 'Shinjuku Gyoen...' }]),
        inclusions: ['Premium hotels', 'JR Pass'],
        exclusions: ['Meals'],
        batches: JSON.stringify([{ id: 1, date: 'Mar 2026', slots: 0, price: '₹1,49,999', status: 'soldout' }]),
        gallery: ['https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e']
      },
      {
        id: 'iceland',
        title: 'Iceland Adventure',
        subtitle: 'Land of Fire & Ice',
        category: 'Adventure',
        country: 'Iceland',
        tagline: 'Chasing the Northern Lights',
        hero_image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae',
        rating: 5.0,
        reviews: 184,
        duration: '6 Days / 5 Nights',
        group_size: '8-12 people',
        difficulty: 'Moderate',
        price: '₹1,99,999',
        original_price: '₹2,30,000',
        overview: 'Witness glaciers, volcanoes, and the Northern Lights...',
        itinerary: JSON.stringify([{ day: 1, title: 'Reykjavik', description: 'Blue Lagoon...' }]),
        inclusions: ['Luxury pods', '4x4 vehicle'],
        exclusions: ['Flights'],
        batches: JSON.stringify([{ id: 1, date: 'Nov 2026', slots: 4, price: '₹1,99,999', status: 'available' }]),
        gallery: ['https://images.unsplash.com/photo-1476610182048-b716b8518aae']
      },
      {
        id: 'switzerland',
        title: 'Swiss Alps Luxury',
        subtitle: 'Alps Exploration',
        category: 'Honeymoon',
        country: 'Switzerland',
        tagline: 'Snow-capped peaks and chocolate factories',
        hero_image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e',
        rating: 4.9,
        reviews: 215,
        duration: '6 Days / 5 Nights',
        group_size: '10-14 people',
        difficulty: 'Easy',
        price: '₹1,74,999',
        original_price: '₹2,10,000',
        overview: 'Explore Lucerne, Interlaken, and Zermatt...',
        itinerary: JSON.stringify([{ day: 1, title: 'Zurich', description: 'Lake Zurich...' }]),
        inclusions: ['Swiss Travel Pass', '5-star stay'],
        exclusions: ['Personal expenses'],
        batches: JSON.stringify([{ id: 1, date: 'Jan 2026', slots: 8, price: '₹1,74,999', status: 'available' }]),
        gallery: ['https://images.unsplash.com/photo-1531310197839-ccf54634509e']
      }
    ];

    const query = `
      INSERT INTO trips (id, title, subtitle, tagline, hero_image, rating, reviews, duration, group_size, difficulty, price, original_price, category, country, overview, itinerary, inclusions, exclusions, batches, gallery)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)
      ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, price = EXCLUDED.price;
    `;

    for (const trip of seedTrips) {
      await pool.query(query, [
        trip.id, trip.title, trip.subtitle, trip.tagline, trip.hero_image,
        trip.rating, trip.reviews, trip.duration, trip.group_size,
        trip.difficulty, trip.price, trip.original_price, trip.category,
        trip.country, trip.overview, trip.itinerary, trip.inclusions,
        trip.exclusions, trip.batches, trip.gallery
      ]);
    }
    console.log('🌱 Seeded 5 major trips successfully');

    process.exit(0);
  } catch (err) {
    console.error('❌ DB Init Error:', err);
    process.exit(1);
  }
};

initDb();
