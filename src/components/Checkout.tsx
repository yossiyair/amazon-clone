import type { SelectedOption } from "../types/cart"
import { formatCurrency } from "../utils/formatCurrency";
import "./Checkout.css";

type CheckoutProps = {
  filteredCartProducts: {
    productId: string;
    title: string;
    image: string;
    priceCents: number;
    quantity: number;
    selectedOptions: SelectedOption[];
    deliveryOption: 'free' | 'standard' | 'express';
  }[]

  onUpdateDeliveryOption: (selectedDeliveryOption: {
    productId: string,
    selectedDeliveryOption: 'free' | 'standard' | 'express',
    selectedOptions: SelectedOption[]
  }) => void 
}

export function Checkout({ filteredCartProducts, onUpdateDeliveryOption }: CheckoutProps) {

  return (
    <>
      {filteredCartProducts.map((cartProduct) => {
        const key = `${cartProduct.productId}-${JSON.stringify(cartProduct.selectedOptions)}`;
        console.log(cartProduct);

        return (
          <div key={key} className="checkout-product-container">
            <div>
              <p>{cartProduct.title}</p>
              <img src={cartProduct.image} alt={cartProduct.title}
                className="cart-product-image"
              />
              <p>Quantity: {cartProduct.quantity}</p>
              <p>Price: {formatCurrency(cartProduct.priceCents)}</p>
              {cartProduct.selectedOptions.map((selectedOption) => {
                return (
                  <div key={selectedOption.name}>
                    <p>{`${selectedOption.name}: ${selectedOption.value}`}</p>
                    <p></p>
                  </div>
                )
              })
              }
            </div>

            <div className="delivery-options">
              <fieldset className="delivery-options-group">
                <legend>Choose a delivery option</legend>

                <label className="delivery-option">
                  <input 
                    type="radio"
                    name={`delivery-${key}`}
                    value="free"
                    onChange={(event) => {
                      onUpdateDeliveryOption({
                        productId: cartProduct.productId,
                        selectedDeliveryOption: event.target.value as 'free' | 'standard' | 'express',
                        selectedOptions: cartProduct.selectedOptions
                      });
                    }}
                    checked={cartProduct.deliveryOption === 'free'}
                  />

                  <span className="delivery-option-details">
                    <strong>Free Delivery</strong>
                    <span>Estimated delivery within 7 days</span>
                  </span>

                  <span className="delivery-option-price">
                    FREE
                  </span>
                </label>

                <label className="delivery-option">
                  <input
                    type="radio"
                    name={`delivery-${key}`}
                    value="standard"
                    onChange={(event) => {
                      onUpdateDeliveryOption({
                        productId: cartProduct.productId,
                        selectedDeliveryOption: event.target.value as 'free' | 'standard' | 'express',
                        selectedOptions: cartProduct.selectedOptions
                      });
                    }}
                    checked={cartProduct.deliveryOption === 'standard'}
                  />

                  <span className="delivery-option-details">
                    <strong>Standard Delivery</strong>
                    <span>Estimated delivery within 3 days</span>
                  </span>

                  <span className="delivery-option-price">
                    $9.90
                  </span>
                </label>

                <label className="delivery-option">
                  <input
                    type="radio"
                    name={`delivery-${key}`}
                    value="express"
                    onChange={(event) => {
                      onUpdateDeliveryOption({
                        productId: cartProduct.productId,
                        selectedDeliveryOption: event.target.value as 'free' | 'standard' | 'express',
                        selectedOptions: cartProduct.selectedOptions
                      });
                    }}
                    checked={cartProduct.deliveryOption === 'express'}
                  />

                  <span className="delivery-option-details">
                    <strong>Express Delivery</strong>
                    <span>Estimated delivery within 1 day</span>
                  </span>

                  <span className="delivery-option-price">
                    $14.90
                  </span>
                </label>
              </fieldset>
            </div>
          </div>
        )
      })
      }
    </>
  )
}
