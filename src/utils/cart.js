import toast from "react-hot-toast";

export function getCart() {
  const cartString = localStorage.getItem("cart");

  if (cartString == null) {
    localStorage.setItem("cart", "[]");
    return [];
  } else {
    const cart = JSON.parse(cartString);
    return cart;
  }
}

export function addToCart(product, quantity) {
  const cart = getCart();

  //  Check the product is already present in the cart
  const index = cart.findIndex((item) => {
    return item.productId == product.productId;
  });

  if (index == -1) {
    cart.push({
      productId: product.productId,
      name: product.name,
      price: product.price,
      labelledPrice: product.labelledPrice,
      quantity: product.quantity,
      image: product.images[0],
    });

    toast.success(`${product.name} added to the cart..!`);
  } else {
    const newQty = cart[index].quantity + quantity;
    toast.success(`${product.name} quantity changed to ${newQty} ..!`);
    if (newQty <= 0) {
      // remove the item from the cart
      cart.splice(index, 1);
      toast.success(`${product.name} removed from the cart..!`);
    } else {
      cart[index].quantity = newQty;
    }
  }

  const cartString = JSON.stringify(cart);
  localStorage.setItem("cart", cartString);
}

export function emptyCart() {
  localStorage.setItem("cart", "[]");
}

// Total
export function getCartTotal() {
  let total = 0;
  const cart = getCart();
  cart.forEach((item) => {
    total += item.price * item.quantity;
  });
  return total;
}
