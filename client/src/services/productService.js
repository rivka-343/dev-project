import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/products';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const productService = {
  /**
   * Fetch all products from the API
   * @returns {Promise} Array of products
   */
  getAllProducts: async () => {
    try {
      const response = await axiosInstance.get('/');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch products: ${error.message}`);
    }
  },

  /**
   * Fetch a single product by ID
   * @param {string} productId - The ID of the product to fetch
   * @returns {Promise} Product object
   */
  getProductById: async (productId) => {
    try {
      const response = await axiosInstance.get(`/${productId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch product: ${error.message}`);
    }
  },

  /**
   * Create a new product
   * @param {Object} productData - The product data to create
   * @returns {Promise} Created product object
   */
  createProduct: async (productData) => {
    try {
      const response = await axiosInstance.post('/', productData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create product: ${error.message}`);
    }
  },

  /**
   * Update an existing product
   * @param {string} productId - The ID of the product to update
   * @param {Object} productData - The updated product data
   * @returns {Promise} Updated product object
   */
  updateProduct: async (productId, productData) => {
    try {
      const response = await axiosInstance.put(`/${productId}`, productData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update product: ${error.message}`);
    }
  },

  /**
   * Delete a product
   * @param {string} productId - The ID of the product to delete
   * @returns {Promise} Response from delete request
   */
  deleteProduct: async (productId) => {
    try {
      const response = await axiosInstance.delete(`/${productId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to delete product: ${error.message}`);
    }
  },
};

export default productService;
