const express = require('express');
const router = express.Router();
const dbStore = require('../services/dbStore');

/**
 * GET /api/db/state
 * Returns the persisted ShopLedger database state
 */
router.get('/state', (req, res) => {
  const state = dbStore.readState();
  return res.json({
    success: true,
    ...state
  });
});

/**
 * PUT /api/db/state
 * Saves the ShopLedger database state
 */
router.put('/state', (req, res) => {
  const body = req.body;
  if (!body || typeof body !== 'object') {
    return res.status(400).json({
      success: false,
      error: 'Expected JSON object with database collections.'
    });
  }
  const saved = dbStore.writeState(body);
  return res.json({
    success: true,
    counts: {
      users: saved.users.length,
      shops: saved.shops.length,
      items: saved.items.length,
      tx: saved.tx.length,
      mail: saved.mail.length
    }
  });
});

module.exports = router;
