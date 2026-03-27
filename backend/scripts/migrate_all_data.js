require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const pool = require('../config/db');

const migrateAllData = async () => {
  try {
    console.log('🔄 Starting full database-driven data migration...');

    // 1. Create Tables
    await pool.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        label VARCHAR(100) UNIQUE,
        icon VARCHAR(50),
        color TEXT
      );

      CREATE TABLE IF NOT EXISTS domestic_destinations (
        id SERIAL PRIMARY KEY,
        state VARCHAR(100) UNIQUE,
        cities JSONB,
        thumbnail TEXT
      );

      CREATE TABLE IF NOT EXISTS international_destinations (
        id SERIAL PRIMARY KEY,
        country VARCHAR(100) UNIQUE,
        cities JSONB,
        thumbnail TEXT
      );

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
        save VARCHAR(50),
        category VARCHAR(100),
        country VARCHAR(100),
        state VARCHAR(100),
        region VARCHAR(50),
        badge VARCHAR(100),
        overview TEXT,
        itinerary JSONB,
        inclusions TEXT[],
        exclusions TEXT[],
        batches JSONB,
        gallery TEXT[],
        is_carousel BOOLEAN DEFAULT FALSE,
        is_best_seller BOOLEAN DEFAULT FALSE
      );
    `);

    // 2. Categories
    const categories = [
      { label: 'Honeymoon', icon: '👩‍❤️‍👨', color: 'bg-rose-50 text-rose-500 border-rose-100' },
      { label: 'Adventure', icon: '🧗', color: 'bg-orange-50 text-orange-600 border-orange-100' },
      { label: 'Beach', icon: '🏖️', color: 'bg-blue-50 text-blue-500 border-blue-100' },
      { label: 'Spiritual', icon: '🕉️', color: 'bg-amber-50 text-amber-600 border-amber-100' },
      { label: 'Cultural', icon: '🏛️', color: 'bg-rose-50 text-rose-600 border-rose-100' },
      { label: 'Premium', icon: '💎', color: 'bg-violet-50 text-violet-600 border-violet-100' },
    ];
    for (const c of categories) {
      await pool.query('INSERT INTO categories (label, icon, color) VALUES ($1,$2,$3) ON CONFLICT (label) DO NOTHING', [c.label, c.icon, c.color]);
    }

    // 3. Domestic Destinations
    const domestic = [
      { state: "🏔️ Mountains & Ladakh", cities: ["Ladakh", "Leh", "Nubra", "Pangong", "Spiti", "Sangla", "Kashmir"], thumbnail: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2" },
      { state: "🏕️ Himachal & Treks", cities: ["Manali", "Kasol", "Kheerganga", "Triund", "McLeod Ganj", "Dharamshala"], thumbnail: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23" },
      { state: "🌄 Uttarakhand Sacred", cities: ["Kedarnath", "Rishikesh", "Chopta", "Chandrashila", "Kanatal", "Tehri"], thumbnail: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5" },
      { state: "🏜️ Rajasthan & Culture", cities: ["Jaisalmer", "Pushkar", "Udaipur", "Jaipur", "Varanasi"], thumbnail: "https://images.unsplash.com/photo-1477587458883-47145ed94245" },
      { state: "🌊 Kerala Backwaters", cities: ["Munnar", "Alleppey", "Kochi", "Wayanad", "Varkala"], thumbnail: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2" }
    ];
    for (const d of domestic) {
      await pool.query('INSERT INTO domestic_destinations (state, cities, thumbnail) VALUES ($1,$2,$3) ON CONFLICT (state) DO UPDATE SET cities = EXCLUDED.cities', [d.state, JSON.stringify(d.cities), d.thumbnail]);
    }

    // 4. International Destinations
    const international = [
      { country: "Thailand", cities: ["Bangkok", "Phuket", "Krabi", "Pattaya", "Chiang Mai"], thumbnail: "https://images.unsplash.com/photo-1528181304800-2f14081989ec" },
      { country: "Vietnam", cities: ["Hanoi", "Ho Chi Minh City", "Da Nang", "Ha Long Bay", "Hoi An"], thumbnail: "https://images.unsplash.com/photo-1528127269322-539801943592" },
      { country: "Bali", cities: ["Ubud", "Seminyak", "Nusa Penida", "Uluwatu", "Canggu"], thumbnail: "https://images.unsplash.com/photo-1537996194471-e657df975ab4" },
      { country: "Dubai (UAE)", cities: ["Dubai City", "Abu Dhabi", "Sharjah", "Desert Safari"], thumbnail: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c" },
      { country: "Japan", cities: ["Tokyo", "Kyoto", "Osaka", "Nara", "Mount Fuji"], thumbnail: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e" },
      { country: "Europe", cities: ["Switzerland", "Paris", "Italy", "London", "Amsterdam"], thumbnail: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b" }
    ];
    for (const i of international) {
      await pool.query('INSERT INTO international_destinations (country, cities, thumbnail) VALUES ($1,$2,$3) ON CONFLICT (country) DO UPDATE SET cities = EXCLUDED.cities', [i.country, JSON.stringify(i.cities), i.thumbnail]);
    }

    // 5. THE TRIPS
    const allTrips = [
      {
        id: 'bali-luxury',
        title: 'Bali Luxury Escape',
        subtitle: 'Paradise Palms',
        tagline: 'Experience the magic of the Island of Gods',
        hero_image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
        rating: 4.9,
        reviews: 412,
        duration: '7 Days',
        price: '₹84,999',
        original_price: '₹1,10,000',
        save: '₹25,001',
        category: 'Beach',
        country: 'Indonesia',
        region: 'International',
        is_carousel: true,
        is_best_seller: true,
        badge: 'Top Rated',
        overview: 'Discover the enchanting island of Bali with its lush rice terraces, ancient temples, pristine beaches, and vibrant nightlife.',
        itinerary: JSON.stringify([{ day: 1, title: 'Arrival', description: 'Seminyak check-in.' }])
      },
      {
        id: 'paris-romance',
        title: 'Paris Romance',
        subtitle: 'Amour à Paris',
        hero_image: 'https://images.unsplash.com/photo-1502602898657-3e917247a183',
        rating: 4.8,
        reviews: 476,
        duration: '5 Days',
        price: '₹1,59,999',
        original_price: '₹2,00,000',
        save: '₹40,001',
        category: 'Honeymoon',
        country: 'France',
        region: 'International',
        is_carousel: true,
        is_best_seller: true,
        badge: 'Recommended'
      },
      {
        id: 'ladakh-circuit',
        title: 'Ladakh Ultimate Circuit',
        subtitle: 'High Altitude Adventure',
        hero_image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2',
        rating: 5.0,
        reviews: 890,
        duration: '9 Days',
        price: '₹48,999',
        original_price: '₹65,000',
        save: '₹16,001',
        category: 'Adventure',
        state: 'Ladakh',
        country: 'India',
        region: 'Domestic',
        is_best_seller: true,
        badge: 'Best Seller'
      },
      {
        id: 'spiti-valley',
        title: 'Spiti Valley Expedition',
        subtitle: 'Middle Land Adventure',
        hero_image: 'https://images.unsplash.com/photo-1589135398309-0d54025ca483',
        rating: 4.9,
        reviews: 420,
        duration: '8 Days',
        price: '₹22,999',
        category: 'Adventure',
        state: 'Himachal Pradesh',
        country: 'India',
        region: 'Domestic'
      },
      {
        id: 'kashmir-paradise',
        title: 'Kashmir Paradise Tour',
        hero_image: 'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5',
        rating: 4.8,
        price: '₹24,999',
        state: 'Jammu & Kashmir',
        country: 'India',
        region: 'Domestic'
      },
      {
        id: 'kedarnath-spiritual',
        title: 'Kedarnath Spiritual Trek',
        hero_image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23',
        rating: 4.9,
        price: '₹18,999',
        state: 'Uttarakhand',
        country: 'India',
        region: 'Domestic',
        badge: 'Spiritual'
      },
      {
        id: 'varanasi-heritage',
        title: 'Varanasi Heritage Walk',
        hero_image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc',
        rating: 4.7,
        price: '₹11,999',
        state: 'Uttar Pradesh',
        country: 'India',
        region: 'Domestic'
      },
      {
        id: 'kasol-kheerganga',
        title: 'Kasol & Kheerganga Trek',
        hero_image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23',
        rating: 4.8,
        price: '₹7,999',
        state: 'Himachal Pradesh',
        country: 'India',
        region: 'Domestic'
      },
      {
        id: 'swiss-alps',
        title: 'Swiss Alps Luxury',
        tagline: 'Alps Exploration',
        hero_image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e',
        rating: 5.0,
        price: '₹1,74,999',
        country: 'Switzerland',
        region: 'International',
        is_carousel: true
      }
    ];

    const tripQuery = `
      INSERT INTO trips (id, title, subtitle, tagline, hero_image, rating, reviews, duration, price, original_price, save, category, country, state, region, badge, itinerary, is_carousel, is_best_seller)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
      ON CONFLICT (id) DO UPDATE SET is_carousel = EXCLUDED.is_carousel, is_best_seller = EXCLUDED.is_best_seller, price = EXCLUDED.price;
    `;

    for (const t of allTrips) {
      await pool.query(tripQuery, [
        t.id, t.title, t.subtitle || null, t.tagline || null, t.hero_image, t.rating, t.reviews || 0, t.duration || null,
        t.price, t.original_price || null, t.save || null, t.category || null, t.country || null, t.state || null,
        t.region || null, t.badge || null, t.itinerary || null, t.is_carousel || false, t.is_best_seller || false
      ]);
    }

    console.log('🌱 Full categorization complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Migration Error:', err);
    process.exit(1);
  }
};

migrateAllData();
