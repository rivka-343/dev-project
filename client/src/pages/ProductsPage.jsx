import React, { useState, useEffect } from 'react';
import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';
import productService from '../services/productService';

const ProductsPage = () => {
  // Product list state
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState(null);

  // Form state
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);
  const [formError, setFormError] = useState(null);

  // Delete state
  const [isDeleting, setIsDeleting] = useState({});

  /**
   * Fetch all products from the API
   */
  const fetchProducts = async () => {
    setIsLoadingProducts(true);
    setProductsError(null);
    try {
      const data = await productService.getAllProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      setProductsError(error.message);
      console.error('Error fetching products:', error);
    } finally {
      setIsLoadingProducts(false);
    }
  };

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  /**
   * Handle adding a new product
   */
  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsFormVisible(true);
    setFormError(null);
  };

  /**
   * Handle editing a product
   */
  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setIsFormVisible(true);
    setFormError(null);
  };

  /**
   * Handle form submission (create or update)
   */
  const handleFormSubmit = async (formData) => {
    setIsSubmittingForm(true);
    setFormError(null);

    try {
      if (selectedProduct) {
        // Update existing product
        const updatedProduct = await productService.updateProduct(
          selectedProduct._id,
          formData
        );
        setProducts((prevProducts) =>
          prevProducts.map((p) =>
            p._id === selectedProduct._id ? updatedProduct : p
          )
        );
      } else {
        // Create new product
        const newProduct = await productService.createProduct(formData);
        setProducts((prevProducts) => [...prevProducts, newProduct]);
      }

      // Close form and reset state
      setIsFormVisible(false);
      setSelectedProduct(null);
    } catch (error) {
      setFormError(error.message);
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmittingForm(false);
    }
  };

  /**
   * Handle deleting a product
   */
  const handleDeleteProduct = async (productId) => {
    // Confirm deletion
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    setIsDeleting((prev) => ({
      ...prev,
      [productId]: true,
    }));

    try {
      await productService.deleteProduct(productId);
      setProducts((prevProducts) =>
        prevProducts.filter((p) => p._id !== productId)
      );
    } catch (error) {
      console.error('Error deleting product:', error);
      alert(`Failed to delete product: ${error.message}`);
    } finally {
      setIsDeleting((prev) => ({
        ...prev,
        [productId]: false,
      }));
    }
  };

  /**
   * Handle closing the form
   */
  const handleCloseForm = () => {
    setIsFormVisible(false);
    setSelectedProduct(null);
    setFormError(null);
  };

  return (
    <div style={styles.pageContainer}>
      <header style={styles.header}>
        <h1 style={styles.mainTitle}>Products Management</h1>
        <p style={styles.subtitle}>
          Manage your product inventory with ease
        </p>
      </header>

      <main style={styles.mainContent}>
        {/* Form Section */}
        <section style={styles.formSection}>
          {isFormVisible ? (
            <div style={styles.formContainer}>
              <div style={styles.formHeader}>
                <h2 style={styles.formTitle}>
                  {selectedProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button
                  onClick={handleCloseForm}
                  style={styles.closeButton}
                  title="Close form"
                >
                  ✕
                </button>
              </div>

              {formError && (
                <div style={styles.errorAlert}>
                  <strong>Error:</strong> {formError}
                </div>
              )}

              <ProductForm
                onSubmit={handleFormSubmit}
                initialProduct={selectedProduct}
                isLoading={isSubmittingForm}
              />
            </div>
          ) : (
            <button onClick={handleAddProduct} style={styles.addButton}>
              + Add New Product
            </button>
          )}
        </section>

        {/* Products List Section */}
        <section style={styles.listSection}>
          <ProductList
            products={products}
            isLoading={isLoadingProducts}
            error={productsError}
            onDelete={handleDeleteProduct}
            onEdit={handleEditProduct}
            isDeleting={isDeleting}
          />
        </section>
      </main>
    </div>
  );
};

const styles = {
  pageContainer: {
    minHeight: '100vh',
    backgroundColor: '#fafafa',
  },
  header: {
    backgroundColor: '#fff',
    borderBottom: '1px solid #e0e0e0',
    padding: '32px 24px',
    textAlign: 'center',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
  },
  mainTitle: {
    margin: '0 0 8px 0',
    fontSize: '28px',
    fontWeight: '700',
    color: '#333',
  },
  subtitle: {
    margin: '0',
    fontSize: '14px',
    color: '#999',
  },
  mainContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '32px 24px',
  },
  formSection: {
    marginBottom: '40px',
  },
  formContainer: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  },
  formHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  formTitle: {
    margin: '0',
    fontSize: '20px',
    fontWeight: '700',
    color: '#333',
  },
  closeButton: {
    padding: '4px 12px',
    fontSize: '20px',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#999',
    cursor: 'pointer',
    transition: 'color 0.2s ease',
  },
  errorAlert: {
    padding: '12px 16px',
    marginBottom: '16px',
    backgroundColor: '#ffebee',
    color: '#c62828',
    borderRadius: '4px',
    border: '1px solid #ef5350',
    fontSize: '14px',
  },
  addButton: {
    padding: '12px 24px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#fff',
    backgroundColor: '#27ae60',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  listSection: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  },
};

export default ProductsPage;
