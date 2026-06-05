export type FinanceSummary = {
  currency: string;
  dateRange: string;
  grossRevenue: number;
  netRevenue: number;
  estimatedProfit: number;
  foodCost: number;
  staffCost: number;
  adSpend: number;
  deliveryAppFees: number;
  refunds: number;
  supplierPaymentsDue: number;
  availablePayout: number;
  profitMarginPercent: number;
};

export type TransactionType = "income" | "expense";
export type TransactionSource =
  | "direct_ordering"
  | "supplier"
  | "ads"
  | "delivery_apps";
export type TransactionStatus = "pending" | "completed" | "failed";

export type FinancialTransaction = {
  id: string;
  type: TransactionType;
  source: TransactionSource;
  description: string;
  descriptionAr: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  transactionDate: string;
};

export type InvoiceStatus = "due_soon" | "overdue" | "paid" | "pending";
export type InvoiceType = "supplier" | "customer";

export type Invoice = {
  id: string;
  type: InvoiceType;
  supplierName: string;
  supplierNameAr: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  subtotal: number;
  taxTotal: number;
  total: number;
  currency: string;
  dueDate: string;
  issuedAt: string;
};
