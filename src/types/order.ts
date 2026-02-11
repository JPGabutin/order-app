export interface CreateOrderRequest {
    items: { id: string; quantity: number }[];
    customer: { name: string; email: string };
}

export type CreateOrderResponse =
    | { orderId: string; status: 'CONFIRMED'; total: number }
    | { orderId: string; status: 'REJECTED'; reason: string };
