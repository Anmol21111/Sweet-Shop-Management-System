const Sweet = require('../models/Sweet');
const { validationResult } = require('express-validator');

const createSweet = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const sweet = await Sweet.create(req.body);
    res.status(201).json({ sweet });
  } catch (error) {
    next(error);
  }
};

const getAllSweets = async (req, res, next) => {
  try {
    const sweets = await Sweet.findAll();
    res.json({ sweets });
  } catch (error) {
    next(error);
  }
};

const getSweetById = async (req, res, next) => {
  try {
    const sweet = await Sweet.findById(req.params.id);
    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }
    res.json({ sweet });
  } catch (error) {
    next(error);
  }
};

const searchSweets = async (req, res, next) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    const sweets = await Sweet.search({
      name,
      category,
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined
    });
    res.json({ sweets });
  } catch (error) {
    next(error);
  }
};

const updateSweet = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const sweet = await Sweet.update(req.params.id, req.body);
    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }
    res.json({ sweet });
  } catch (error) {
    next(error);
  }
};

const deleteSweet = async (req, res, next) => {
  try {
    await Sweet.delete(req.params.id);
    res.json({ message: 'Sweet deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const purchaseSweet = async (req, res, next) => {
  try {
    const { quantity = 1 } = req.body;
    const sweet = await Sweet.purchase(req.params.id, quantity);
    
    if (!sweet) {
      return res.status(400).json({ 
        error: 'Insufficient stock or sweet not found' 
      });
    }
    
    res.json({ 
      message: 'Purchase successful', 
      sweet,
      purchasedQuantity: quantity 
    });
  } catch (error) {
    next(error);
  }
};

const restockSweet = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity <= 0) {
      return res.status(400).json({ error: 'Valid quantity required' });
    }

    const sweet = await Sweet.restock(req.params.id, quantity);
    if (!sweet) {
      return res.status(404).json({ error: 'Sweet not found' });
    }
    
    res.json({ 
      message: 'Restock successful', 
      sweet,
      restockedQuantity: quantity 
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSweet,
  getAllSweets,
  getSweetById,
  searchSweets,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet
};