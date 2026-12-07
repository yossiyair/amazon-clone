import type { Product } from "../types/product"
import { ProductCard } from "./ProductCard"
import type { SelectedOption } from "../types/cart";
import "./ProductsGrid.css";
import { useState } from "react";

type ProductsGridProps = {
  products: Product[];
  onAddToCart: (productId: string, quantity: number, selectedOptions: SelectedOption[]) => void;
}

type SortByPrice = 'low to high' | 'high to low' | '';

export function ProductsGrid({ products, onAddToCart }: ProductsGridProps) {
  const [selectedSortPrice, setSelectedSortPrice] = useState<SortByPrice>('');

  const sortedProducts = [...products];

  if (selectedSortPrice !== '') {
    sortedProducts.sort((a, b) => {
    if (selectedSortPrice === 'low to high') {
      return a.priceCents - b.priceCents;
    } else if (selectedSortPrice === 'high to low') {
      return b.priceCents - a.priceCents;
    }
  });
  }
  
  return (
    <>
      <select
        value={selectedSortPrice}
        onChange={(event) => {
          setSelectedSortPrice(event.target.value as SortByPrice);
        }}
      >
        <option value="">Sort product price</option>
        <option value="low to high">Low to high</option>
        <option value="high to low">High to low</option>
      </select>
      <div className="product-card-container">
        {sortedProducts.map((product) => {
          return (
            <ProductCard 
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ) 
        })}
      </div>
    </>
  )
}
