import { useState, useEffect } from "react";
import { getProducts } from "./services/productService"
import type { Product } from "./types/product";
import type { CartItem, SelectedOption } from "./types/cart";
import { Navbar } from "./components/Navbar";
import { ProductsGrid } from "./components/ProductsGrid";
import { Checkout } from "./components/Checkout";
import { Routes, Route } from "react-router";

type UpdateSelectedOption = {
  productId: string,
  selectedDeliveryOption: 'free' | 'standard' | 'express',
  selectedOptions: SelectedOption[]
}

type ProductIdentity = {
  productId: string,
  selectedOptions: SelectedOption[]
}

type FilteredCartProducts = {
  productId: string;
  title: string;
  image: string;
  priceCents: number;
  quantity: number;
  selectedOptions: SelectedOption[];
  deliveryOption: 'free' | 'standard' | 'express';
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  function handleAddToCart(productId: string, quantity: number, selectedOptions: SelectedOption[]): void {
    const productIdentity = {
        productId: productId,
        selectedOptions: selectedOptions
      };

    setCart((currentCart) => {
      const productExistInCart = currentCart.find((cartItem) => {
        
        return matchesProduct(productIdentity, cartItem);
      });

      if (productExistInCart) {
        return currentCart.map((cartItem) => {
          if (cartItem === productExistInCart) {
            return {
              ...cartItem,
              quantity: cartItem.quantity + quantity
            }
          }

          return cartItem;
        });
      } else {
        return [...currentCart,
        {
          productId,
          quantity,
          selectedOptions,
          deliveryOption: 'free'
        }]
      }
    })
  }

  function updateDeliveryOption(deliveryUpdateDetails: UpdateSelectedOption): void {
    setCart((currentCart) => {
      return currentCart.map((cartItem) => {

        if (matchesProduct(deliveryUpdateDetails, cartItem)) {
          return {
            ...cartItem,
            deliveryOption: deliveryUpdateDetails.selectedDeliveryOption
          }
        }

        return cartItem;
      });
    });
  }
  
  function matchesProduct(productIdentity: ProductIdentity, cartItem: CartItem): boolean {
    const matchesProduct = productIdentity.productId === cartItem.productId;

    if (productIdentity.selectedOptions.length === cartItem.selectedOptions.length && matchesProduct) {
      const matchesSelectedOptions = productIdentity.selectedOptions.every((payloadSelectedOption) => {

        return cartItem.selectedOptions.some((cartItemSelectedOption) => {
          const matchesNameValue = payloadSelectedOption.name === cartItemSelectedOption.name && payloadSelectedOption.value === cartItemSelectedOption.value;

          return matchesNameValue;
        });
      });

      return matchesSelectedOptions;
    }

    return false;
  }

  const cartProducts = cart.map((cartItem) => {
    const matchesProduct = products.find((product) => {
      if (cartItem.productId === product.id) {
        return product;
      }
    });

    if (!matchesProduct) {
      return null;
    }

    return {
      productId: matchesProduct.id,
      title: matchesProduct.title,
      image: matchesProduct.image,
      priceCents: matchesProduct.priceCents,
      quantity: cartItem.quantity,
      selectedOptions: cartItem.selectedOptions,
      deliveryOption: cartItem.deliveryOption
    }
  });

  const filteredCartProducts: FilteredCartProducts[] = cartProducts.filter((cartProduct) => cartProduct !== null);

  useEffect(() => {
    const loadProducts = async () => {
      const productData = await getProducts();
      setProducts(productData);
    }

    loadProducts();
  }, []);

  return (
    <>
      <Navbar
        cart={cart}
      />

      <Routes>
        <Route path="/"
          element={
            <ProductsGrid
              products={products}
              onAddToCart={handleAddToCart}
            />} />
        <Route path="/checkout"
          element={
            <Checkout
              filteredCartProducts={filteredCartProducts}
              onUpdateDeliveryOption={updateDeliveryOption}
            />} />
      </Routes>
    </>
  )
}

export default App
