import React from "react";

function UserDashboard({ products, setProducts }) {

  const handleBuy = (index) => {
    const updated = [...products];

    const productName = updated[index].name;
    const productQuality = updated[index].quality;
    const currentQty = parseInt(updated[index].quantity);

    // 🔹 Ask how many items user wants
    const input = prompt(
      `Enter quantity to buy\nAvailable stock: ${currentQty}`
    );

    // If user clicks cancel
    if (input === null) return;

    const buyQty = parseInt(input);

    //  Invalid input check
    if (isNaN(buyQty) || buyQty <= 0) {
      alert("Please enter a valid quantity!");
      return;
    }

    //  Over stock check
    if (buyQty > currentQty) {
      alert("Not enough stock available!");
      return;
    }

    const remainingQty = currentQty - buyQty;

    // Update quantity or remove product
    if (remainingQty > 0) {
      updated[index] = {
        ...updated[index],
        quantity: remainingQty
      };
    } else {
      updated.splice(index, 1);
    }

    setProducts(updated);

    // ✅ Success message
    alert(
      ` Product Purchased Successfully😊!\n\n` +
      `Product Name: ${productName}\n` +
      `Quality: ${productQuality}\n` +
      `Purchased Quantity: ${buyQty}\n` +
      `Remaining Quantity: ${remainingQty}`
    );
  };

  return (
    <div>
      <h2>User Dashboard</h2>

      {products.length === 0 ? (
        <p>No Products Available</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Quality</th>
              <th>Quantity</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.quality}</td>
                <td>{item.quantity}</td>
                <td>
                  <button onClick={() => handleBuy(index)}>
                    Buy
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserDashboard;