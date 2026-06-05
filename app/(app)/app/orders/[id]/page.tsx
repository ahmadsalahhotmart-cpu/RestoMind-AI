import { notFound } from "next/navigation";

import { OrderDetailsPage } from "@/components/orders/order-details-page";
import { getOrderDetailsData } from "@/lib/data/orders";
import { supabaseServer } from "@/lib/supabase/service-role";

type OrderDetailsRouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function OrderDetailsRoute({
  params,
}: OrderDetailsRouteProps) {
  const { id } = await params;
  const orderDetails = await getOrderDetailsData(id, supabaseServer);

  if (!orderDetails) {
    notFound();
  }

  return (
    <OrderDetailsPage
      order={orderDetails.order}
      orderItems={orderDetails.orderItems}
      customer={orderDetails.customer}
      branch={orderDetails.branch}
    />
  );
}
