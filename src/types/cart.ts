
export type CartItem = {
  productId: string;
  quantity: number;
  selectedOptions: SelectedOption[];
  deliveryOption: 'free' | 'standard' | 'express';
};

export type SelectedOption = {
  name: string;
  value: string;
};
