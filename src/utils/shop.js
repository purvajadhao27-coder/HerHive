
 // Get saved products from localStorage
export function getSavedItems(key) {
  const items = JSON.parse(localStorage.getItem(key)) || [];

  // Merge duplicate cart products
  if (key === 'herhiveCart') {
    const mergedCart = [];

    items.forEach(item => {
      const existing = mergedCart.find(product =>
        product.name.trim().toLowerCase() === item.name.trim().toLowerCase() &&
        product.category === item.category
      );

      if (existing) {
        existing.quantity =
          (existing.quantity || 1) + (item.quantity || 1);
      } else {
        mergedCart.push({ ...item, quantity: item.quantity || 1 });
      }
    });

    localStorage.setItem(key, JSON.stringify(mergedCart));
    return mergedCart;
  }

  return items;
}

// Add product to cart
export function addToCart(product, quantity = 1) {
  const cart = getSavedItems('herhiveCart');

  const existingProduct = cart.find(item =>
    item.name.trim().toLowerCase() === product.name.trim().toLowerCase() &&
    item.category === product.category
  );

  if (existingProduct) {
    existingProduct.quantity =
      (existingProduct.quantity || 1) + quantity;
  } else {
    cart.push({ ...product, quantity });
  }

  localStorage.setItem('herhiveCart', JSON.stringify(cart));
}

// Add product to wishlist
export function addToWishlist(product) {
  const wishlist = getSavedItems('herhiveWishlist');

  const exists = wishlist.some(item => item.id === product.id);

  if (!exists) {
    wishlist.push(product);
    localStorage.setItem('herhiveWishlist', JSON.stringify(wishlist));
    return true;
  }

  return false;
}

// Remove product from cart
export function removeFromCart(id) {
  const cart = getSavedItems('herhiveCart');
  const updatedCart = cart.filter(item => item.id !== id);

  localStorage.setItem('herhiveCart', JSON.stringify(updatedCart));
}

// Remove product from wishlist
export function removeFromWishlist(id) {
  const wishlist = getSavedItems('herhiveWishlist');
  const updatedWishlist = wishlist.filter(item => item.id !== id);

  localStorage.setItem('herhiveWishlist', JSON.stringify(updatedWishlist));
}

// Update only the selected product quantity
export function updateCartQuantity(id, quantity) {
  const cart = getSavedItems('herhiveCart');

  const updatedCart = cart.map(item =>
    String(item.id) === String(id)
      ? { ...item, quantity }
      : item
  );

  localStorage.setItem('herhiveCart', JSON.stringify(updatedCart));
}
