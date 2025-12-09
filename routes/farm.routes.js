const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../farms.json');

// GET all farms
router.get('/', (req, res) => {
  const farms = JSON.parse(fs.readFileSync(filePath, 'utf8') || '[]');
  res.json(farms);
});

// CREATE a farm
router.post('/', (req, res) => {
  const farms = JSON.parse(fs.readFileSync(filePath, 'utf8') || '[]');
  const newFarm = { id: Date.now(), ...req.body };
  farms.push(newFarm);
  fs.writeFileSync(filePath, JSON.stringify(farms, null, 2));
  res.json(newFarm);
});

module.exports = router;
