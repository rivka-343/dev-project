import React from 'react';

const ProductList = ({
  products = [],
  isLoading = false,
  error = null,
  onDelete,
  onEdit,
  isDeleting = {},
}) => {
  // Show loading state
  if (isLoading) {
    return (
      <div style={styles.container}>
        <p style={styles.message}>Loading products...</p>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div style={styles.container}>
        <p style={{ ...styles.message, color: '#ff6b6b' }}>
          Error: {error}
        </p>
      </div>
    );
  }

  // Show empty state
  if (!products || products.length === 0) {
    return (
      <div style={styles.container}>
        <p style={styles.message}>No products found. Add your first product!</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Products List</h2>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Price</th>
              <th style={styles.th}>Quantity</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={product._id || index} style={styles.bodyRow}>
                <td style={styles.td}>
                  <span style={styles.productName}>{product.name}</span>
                </td>
                <td style={styles.td}>
                  <span style={styles.description}>
                    {product.description || 'N/A'}
                  </span>
                </td>
                <td style={styles.td}>
                  <span style={styles.price}>${product.price.toFixed(2)}</span>
                </td>
                <td style={styles.td}>
                  <span style={styles.quantity}>{product.quantity}</span>
                </td>
                <td style={styles.td}>
                  <div style={styles.actions}>
                    <button
                      onClick={() => onEdit(product)}
                      style={styles.editButton}
                      disabled={isDeleting[product._id]}
                      title="Edit product"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(product._id)}
                      style={styles.deleteButton}
                      disabled={isDeleting[product._id]}
                      title="Delete product"
                    >
                      {isDeleting[product._id] ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={styles.count}>Total Products: {products.length}</p>
    </div>
  );
};

const styles = {
  container: {
    marginTop: '30px',
  },
  title: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#333',
    marginBottom: '16px',
  },
  tableWrapper: {
    overflowX: 'auto',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
  },
  headerRow: {
    backgroundColor: '#f5f5f5',
    borderBottom: '2px solid #e0e0e0',
  },
  bodyRow: {
    borderBottom: '1px solid #e0e0e0',
    transition: 'background-color 0.2s ease',
  },
  th: {
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: '13px',
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  td: {
    padding: '12px 16px',
    fontSize: '14px',
    color: '#333',
  },
  productName: {
    fontWeight: '600',
    color: '#0066cc',
  },
  description: {
    color: '#666',
    maxWidth: '200px',
    display: 'block',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  price: {
    fontWeight: '600',
    color: '#27ae60',
    fontSize: '15px',
  },
  quantity: {
    display: 'inline-block',
    padding: '4px 8px',
    backgroundColor: '#e3f2fd',
    color: '#1976d2',
    borderRadius: '4px',
    fontWeight: '600',
    textAlign: 'center',
    minWidth: '40px',
  },
  actions: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
  },
  editButton: {
    padding: '6px 12px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#fff',
    backgroundColor: '#1976d2',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  deleteButton: {
    padding: '6px 12px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#fff',
    backgroundColor: '#d32f2f',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  message: {
    textAlign: 'center',
    padding: '40px 20px',
    fontSize: '16px',
    color: '#999',
    backgroundColor: '#f5f5f5',
    borderRadius: '8px',
    border: '1px solid #e0e0e0',
  },
  count: {
    marginTop: '16px',
    fontSize: '13px',
    color: '#999',
    textAlign: 'right',
  },
};

export default ProductList;
