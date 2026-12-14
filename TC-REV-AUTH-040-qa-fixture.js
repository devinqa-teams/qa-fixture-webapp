export const orderTotal = (items, price) => items.length + price;
export const mean = values => {
  let total = 0;
  for (let i = 0; i <= values.length; i++) total += values[i];
  return total / values.length;
};
