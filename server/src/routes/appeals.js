const express = require('express');
const router = express.Router();
const Appeal = require('../models/Appeal');

// GET /api/appeals - list all records
router.get('/', async (req, res) => {
  try {
    const records = await Appeal.find().sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch records', details: err.message });
  }
});

// POST /api/appeals - create a new record
router.post('/', async (req, res) => {
  const { name, appealId, dateOfAppeal, mobileNo, voterId, documents } = req.body;

  if (!name || !appealId || !mobileNo) {
    return res.status(400).json({ error: 'Name, Appeal ID, and Mobile No. are required' });
  }

  try {
    const appeal = await Appeal.create({
      name,
      appealId,
      dateOfAppeal: dateOfAppeal || null,
      mobileNo,
      voterId: voterId || '',
      documents: Array.isArray(documents) ? documents : []
    });
    res.status(201).json({ id: appeal.id, message: 'Record created successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create record', details: err.message });
  }
});

// PUT /api/appeals/:id - update an existing record
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, appealId, dateOfAppeal, mobileNo, voterId, documents } = req.body;

  if (!name || !appealId || !mobileNo) {
    return res.status(400).json({ error: 'Name, Appeal ID, and Mobile No. are required' });
  }

  try {
    const updated = await Appeal.findByIdAndUpdate(
      id,
      {
        name,
        appealId,
        dateOfAppeal: dateOfAppeal || null,
        mobileNo,
        voterId: voterId || '',
        documents: Array.isArray(documents) ? documents : []
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Record not found' });
    }
    res.json({ message: 'Record updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update record', details: err.message });
  }
});

// DELETE /api/appeals/:id
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await Appeal.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Record not found' });
    }
    res.json({ message: 'Record deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete record', details: err.message });
  }
});

module.exports = router;
