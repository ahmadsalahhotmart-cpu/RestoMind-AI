import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency } from "@/lib/money/format-money";
import type { OrderItem } from "@/types/order";

type OrderItemsListProps = {
  items: OrderItem[];
  currency: string;
  loading?: boolean;
};

export function OrderItemsList({
  items,
  currency,
  loading = false,
}: OrderItemsListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Items</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-24 rounded-xl" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            title="No order items"
            description="Items, notes, and modifiers will appear here once available."
            className="border-0 bg-transparent px-0 py-8 shadow-none"
          />
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border-subtle bg-surface-soft p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-body font-semibold text-text-primary">
                      {item.quantity}x {item.nameSnapshot}
                    </p>
                    <p className="text-body-small text-text-secondary">
                      {item.nameArSnapshot}
                    </p>
                  </div>

                  <div className="text-end">
                    <p className="text-body font-semibold text-text-primary">
                      {formatCurrency(item.subtotal, { currency })}
                    </p>
                    <Badge variant="secondary">{item.status}</Badge>
                  </div>
                </div>

                {item.modifiers.length > 0 ? (
                  <div className="mt-3 space-y-2">
                    <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-muted">
                      Modifiers
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.modifiers.map((modifier, index) => (
                        <Badge key={`${item.id}-${modifier.name}-${index}`} variant="outline">
                          {modifier.name} (+{formatCurrency(modifier.priceDelta, { currency })})
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : null}

                {item.notes ? (
                  <div className="mt-3 rounded-lg border border-border-subtle bg-surface p-3">
                    <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-muted">
                      Notes
                    </p>
                    <p className="mt-1 text-body-small text-text-secondary">{item.notes}</p>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
