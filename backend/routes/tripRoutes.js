const express = require('express');
const router = express.Router();
const pool = require('../config/db');

/**
 * @route   GET /api/trips
 * @desc    Fetch all trips (optionally filtered by category)
 */
router.get('/', async (req, res) => {
  const { category, region, state, country, is_carousel, is_best_seller } = req.query;
  try {
    let query = 'SELECT * FROM trips WHERE 1=1';
    let params = [];
    
    if (category) {
      params.push(category);
      query += ` AND category = $${params.length}`;
    }
    if (region) {
      params.push(region);
      query += ` AND region = $${params.length}`;
    }
    if (state) {
      params.push(state);
      query += ` AND state = $${params.length}`;
    }
    if (country) {
      params.push(country);
      query += ` AND country = $${params.length}`;
    }
    if (is_carousel === 'true') {
      query += ` AND is_carousel = TRUE`;
    }
    if (is_best_seller === 'true') {
      query += ` AND is_best_seller = TRUE`;
    }

    const result = await pool.query(query, params);
    res.json({ success: true, count: result.rows.length, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching trips" });
  }
});

/**
 * @route   GET /api/trips/categories
 */
router.get('/categories', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY id ASC');
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching categories" });
  }
});

/**
 * @route   GET /api/trips/search
 * @desc    Search trips by title or subtitle
 */
router.get('/search', async (req, res) => {
  const { q = '' } = req.query;
  try {
    // Split keywords into an array and filter out empty strings
    const keywords = q.split(/\s+/).filter(word => word.length > 0);
    
    if (keywords.length === 0) {
      return res.json({ success: true, data: [] });
    }

    // Build a dynamic query that checks ALL keywords
    const conditions = keywords.map((_, i) => 
      `(title ILIKE $${i + 1} OR subtitle ILIKE $${i + 1} OR tagline ILIKE $${i + 1} OR country ILIKE $${i + 1} OR category ILIKE $${i + 1})`
    ).join(' AND ');

    const params = keywords.map(kw => `%${kw}%`);

    const query = `
      SELECT id, title, subtitle, price, hero_image, rating, country, category 
      FROM trips 
      WHERE ${conditions} 
      LIMIT 5
    `;

    const result = await pool.query(query, params);
    res.json({ success: true, count: result.rows.length, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Search failed" });
  }
});

/**
 * @route   GET /api/trips/domestic
 */
router.get('/domestic', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM domestic_destinations ORDER BY id ASC');
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching domestic destinations" });
  }
});

/**
 * @route   GET /api/trips/international
 */
router.get('/international', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM international_destinations ORDER BY id ASC');
    res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching international destinations" });
  }
});

/**
 * @route   GET /api/trips/:id
 */
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM trips WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: "Trip not found" });
    }
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching trip" });
  }
});

module.exports = router;
