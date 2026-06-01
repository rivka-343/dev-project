const Product = require('../models/Product');

// Responsibility: Implement business logic for products (CRUD).
// Controllers receive request/response objects and use models for DB ops.

// GET /api/products
const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    return res.status(200).json(products);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    return res.status(200).json(product);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/products
const createProduct = async (req, res) => {
  try {
    const { name, price, category } = req.body;

    // Basic validation
    if (!name || price === undefined) {
      return res.status(400).json({ message: 'Name and price are required' });
    }

    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({ message: 'Price must be a positive number' });
    }

    const product = await Product.create(name, price, category);
    return res.status(201).json(product);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/products/:id
const updateProduct = async (req, res) => {
  try {
    const { name, price, category } = req.body;

    // Check if product exists
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Validate required fields when provided
    if (name === '') return res.status(400).json({ message: 'Name cannot be empty' });
    if (price !== undefined && (typeof price !== 'number' || price < 0)) {
      return res.status(400).json({ message: 'Price must be a positive number' });
    }

    const updated = await Product.update(
      req.params.id,
      name !== undefined ? name : product.name,
      price !== undefined ? price : product.price,
      category !== undefined ? category : product.category
    );

    return res.status(200).json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const deleted = await Product.delete(req.params.id);
    if (!deleted) return res.status(500).json({ message: 'Failed to delete product' });

    return res.status(200).json({ message: 'Product deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
