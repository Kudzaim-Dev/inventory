export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-ZM', {
    style: 'currency',
    currency: 'ZMW',
  }).format(amount);
};

export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export const truncate = (text: string, length: number): string => {
  return text.length > length ? text.substring(0, length) + '...' : text;
};

export const generateBarcode = (): string => {
  return 'BC' + Date.now().toString().slice(-10);
};

export const isLowStock = (quantity: number, reorderLevel: number): boolean => {
  return quantity <= reorderLevel;
};

export const calculateProfit = (sellingPrice: number, costPrice: number, quantity: number): number => {
  return (sellingPrice - costPrice) * quantity;
};

export const calculateMargin = (sellingPrice: number, costPrice: number): number => {
  if (costPrice === 0) return 0;
  return ((sellingPrice - costPrice) / sellingPrice) * 100;
};
