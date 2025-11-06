const express = require('express');
const router = express.Router();
const { searchFoodsFDC, getFoodByFdcId, lookupByUPC } = require('../services/fooddata');

// Health
router.get('/health', (_req, res) => res.json({ ok: true, service: 'external', version: '0.1.0' }));

// USDA search (name → list)
router.get('/fdc/search', async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    if (!q) return res.status(400).json({ error: 'Missing q' });
    const pageSize = Number(req.query.pageSize || 10);
    const data = await searchFoodsFDC(q, pageSize);
    // Normalize a lightweight shape for your UI
    const foods = (data.foods || []).map(f => ({
      fdcId: f.fdcId,
      description: f.description,
      brandName: f.brandName || null,
      servingSize: f.servingSize || null,
      servingSizeUnit: f.servingSizeUnit || null,
      nutrients: (f.foodNutrients || []).map(n => ({
        name: n.nutrientName, unit: n.unitName, value: n.value
      }))
    }));
    res.json({ query: q, count: foods.length, foods });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'FDC search failed' });
  }
});

// USDA detail (fdcId → full)
router.get('/fdc/foods/:fdcId', async (req, res) => {
  try {
    const fdcId = req.params.fdcId;
    const data = await getFoodByFdcId(fdcId);
    res.json(data);
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'FDC fetch failed' });
  }
});

// UPC lookup (mock now, swap later)
router.get('/upc/:upc', async (req, res) => {
  try {
    const item = await lookupByUPC(req.params.upc);
    res.json(item);
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'UPC lookup failed' });
  }
});

module.exports = router;
