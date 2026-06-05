import type { SupabaseClient } from "@supabase/supabase-js";
import type { FinanceSummary, FinancialTransaction, Invoice } from "@/types/finance";

type FinanceClient = Pick<SupabaseClient, "from">;

type FinanceSummaryRow = {
  currency: string | null;
  gross_revenue: number | string | null;
  refunds: number | string | null;
  supplier_payments_due: number | string | null;
  available_payout: number | string | null;
};

type FinanceTransactionRow = {
  id: string;
  legacy_id: string | null;
  type: FinancialTransaction["type"];
  source: FinancialTransaction["source"];
  description: string;
  description_ar: string | null;
  amount: number | string;
  currency: string;
  status: FinancialTransaction["status"];
  transaction_date: string;
};

type FinanceInvoiceRow = {
  id: string;
  legacy_id: string | null;
  type: Invoice["type"];
  invoice_number: string;
  supplier_name_snapshot: string | null;
  supplier_name_ar_snapshot: string | null;
  status: Invoice["status"];
  subtotal: number | string;
  tax_total: number | string;
  total: number | string;
  currency: string;
  issued_at: string;
  due_date: string | null;
};

export type FinanceOverviewData = {
  summary: FinanceSummary;
  invoices: Invoice[];
  transactions: FinancialTransaction[];
};

function toNumber(value: number | string | null | undefined): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function sumExpensesBySource(
  transactions: FinancialTransaction[],
  source: FinancialTransaction["source"]
) {
  return transactions
    .filter((transaction) => transaction.type === "expense" && transaction.source === source)
    .reduce((total, transaction) => total + transaction.amount, 0);
}

function mapTransaction(row: FinanceTransactionRow): FinancialTransaction {
  return {
    id: row.legacy_id ?? row.id,
    type: row.type,
    source: row.source,
    description: row.description,
    descriptionAr: row.description_ar ?? "",
    amount: toNumber(row.amount),
    currency: row.currency,
    status: row.status,
    transactionDate: row.transaction_date,
  };
}

function mapInvoice(row: FinanceInvoiceRow): Invoice {
  return {
    id: row.legacy_id ?? row.id,
    type: row.type,
    supplierName: row.supplier_name_snapshot ?? "",
    supplierNameAr: row.supplier_name_ar_snapshot ?? "",
    invoiceNumber: row.invoice_number,
    status: row.status,
    subtotal: toNumber(row.subtotal),
    taxTotal: toNumber(row.tax_total),
    total: toNumber(row.total),
    currency: row.currency,
    dueDate: row.due_date ?? "",
    issuedAt: row.issued_at,
  };
}

function mapSummary(
  row: FinanceSummaryRow | null,
  transactions: FinancialTransaction[]
): FinanceSummary {
  const grossRevenue = toNumber(row?.gross_revenue);
  const refunds = toNumber(row?.refunds);
  const supplierPaymentsDue = toNumber(row?.supplier_payments_due);
  const foodCost = sumExpensesBySource(transactions, "supplier");
  const adSpend = sumExpensesBySource(transactions, "ads");
  const deliveryAppFees = sumExpensesBySource(transactions, "delivery_apps");
  const staffCost = 0;
  const netRevenue = grossRevenue - refunds;
  const operatingCosts = foodCost + staffCost + adSpend + deliveryAppFees;
  const estimatedProfit = netRevenue - operatingCosts;
  const profitMarginPercent = grossRevenue
    ? Number(((estimatedProfit / grossRevenue) * 100).toFixed(1))
    : 0;

  return {
    currency: row?.currency ?? transactions[0]?.currency ?? "SAR",
    dateRange: "this_month",
    grossRevenue,
    netRevenue,
    estimatedProfit,
    foodCost,
    staffCost,
    adSpend,
    deliveryAppFees,
    refunds,
    supplierPaymentsDue,
    availablePayout: toNumber(row?.available_payout),
    profitMarginPercent,
  };
}

export async function getFinanceOverviewData(
  client?: FinanceClient
): Promise<FinanceOverviewData> {
  if (!client) {
    throw new Error("A server-side Supabase client is required for finance data.");
  }

  const [summaryResult, transactionsResult, invoicesResult] = await Promise.all([
    client.from("finance_summary_view").select("*").limit(1),
    client
      .from("finance_transactions_list_view")
      .select("*")
      .order("transaction_date", { ascending: false }),
    client.from("finance_invoices_list_view").select("*").order("due_date", { ascending: true }),
  ]);

  if (summaryResult.error) {
    console.error("Failed to load finance summary", summaryResult.error);
    throw new Error("Failed to load finance summary");
  }

  if (transactionsResult.error) {
    console.error("Failed to load finance transactions", transactionsResult.error);
    throw new Error("Failed to load finance transactions");
  }

  if (invoicesResult.error) {
    console.error("Failed to load finance invoices", invoicesResult.error);
    throw new Error("Failed to load finance invoices");
  }

  const transactions = ((transactionsResult.data ?? []) as unknown as FinanceTransactionRow[]).map(
    mapTransaction
  );
  const invoices = ((invoicesResult.data ?? []) as unknown as FinanceInvoiceRow[]).map(mapInvoice);

  return {
    summary: mapSummary(
      ((summaryResult.data ?? []) as unknown as FinanceSummaryRow[])[0] ?? null,
      transactions
    ),
    invoices,
    transactions,
  };
}
