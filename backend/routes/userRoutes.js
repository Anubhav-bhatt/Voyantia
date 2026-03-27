const express = require('express');
const router = express.Router();
const pool = require('../config/db');

/**
 * @route   GET /api/user/profile
 * @desc    Fetch current user profile
 */
router.get('/profile', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users LIMIT 1');
    if (result.rows.length === 0) {
      // Mock data if table is empty for first test
      return res.json({
        success: true,
        data: {
          name: "Anubhav Bhatt",
          email: "anubhav@zurri.com",
          location: "New Delhi, India"
        }
      });
    }
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Database Error" });
  }
});

module.exports = router;
