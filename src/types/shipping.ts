export type DeliveryOption = {
    estimatedDeliveryDays: number,
    priceCents: number
  };

export type DeliveryOptions = {
  sevenDaysOption: DeliveryOption,
  threeDaysOption: DeliveryOption,
  oneDayOption: DeliveryOption
}[];