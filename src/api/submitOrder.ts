import { CreateOrderRequest, CreateOrderResponse } from '../types/order';

export const submitOrder = async (
    data: CreateOrderRequest,
): Promise<CreateOrderResponse> => {
    const res = await fetch('http://localhost:3000/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to submit order');
    }

    return res.json();
};
