import React, { useState } from "react";

function AdminDashboard({ products, setProducts }) {
  const [product, setProduct] = useState({
    name: "",
    quality: "",
    quantity: ""
  });

  const [editIndex, setEditIndex] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // Add or Update product
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      const updatedProducts = [...products];
      updatedProducts[editIndex] = product;
      setProducts(updatedProducts);
      setEditIndex(null);
    } else {
      setProducts([...products, product]);
    }

    // Clear form
    setProduct({ name: "", quality: "", quantity: "" });
  };

  // Delete product
  const handleDelete = (index) => {
    const filtered = products.filter((_, i) => i !== index);
    setProducts(filtered);
  };

  // Edit product
  const handleEdit = (index) => {
    setProduct(products[index]);
    setEditIndex(index);
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <form onSubmit={handleSubmit}>
        Product Name:
        <input
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        /><br /><br />

        Product Quality:
        <input
          name="quality"
          value={product.quality}
          onChange={handleChange}
          required
        /><br /><br />

        Product Quantity:
        <input
          name="quantity"
          type="number"
          value={product.quantity}
          onChange={handleChange}
          required
        /><br /><br />

        <button type="submit">
          {editIndex !== null ? "Update" : "Submit"}
        </button>
      </form>

      <br /><br />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Quality</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.quality}</td>
              <td>{item.quantity}</td>
              <td>
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;