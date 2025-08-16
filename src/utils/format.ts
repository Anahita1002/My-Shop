export const formatCurrency = (paisa: number) =>
  (paisa / 100).toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
