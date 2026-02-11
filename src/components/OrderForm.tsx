import { useState } from 'react';
import { submitOrder } from '../api/submitOrder';
import { CreateOrderRequest, CreateOrderResponse } from '../types/order';

export const OrderForm = () => {
    const [customer, setCustomer] = useState({ name: '', email: '' });
    const [items, setItems] = useState([{ id: 'item_1', quantity: 1 }]);

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<CreateOrderResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();

        const data: CreateOrderRequest = { customer, items };

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const res = await submitOrder(data);
            setResult(res);
        } catch (err: any) {
            setError(err?.message || 'Unexpected error');
        } finally {
            setLoading(false);
        }
    };

    const updateItem = (
        index: number,
        field: 'id' | 'quantity',
        value: string | number,
    ) => {
        setItems((prev) =>
            prev.map((item, i) =>
                i === index
                    ? {
                          ...item,
                          [field]: field === 'quantity' ? Number(value) : value,
                      }
                    : item,
            ),
        );
    };

    const addItem = () =>
        setItems((prev) => [
            ...prev,
            { id: `item_${prev.length + 1}`, quantity: 1 },
        ]);

    const removeItem = (index: number) =>
        setItems((prev) => prev.filter((_, i) => i !== index));

    return (
        <form
            onSubmit={handleSubmit}
            style={{
                maxWidth: 500,
                margin: '2rem auto',
                padding: '1rem',
                border: '1px solid #ccc',
                borderRadius: '8px',
            }}
        >
            <h2>Submit Order</h2>

            <div>
                <label>Name:</label>
                <input
                    value={customer.name}
                    onChange={(e) =>
                        setCustomer((c) => ({ ...c, name: e.target.value }))
                    }
                    required
                />
            </div>

            <div>
                <label>Email:</label>
                <input
                    value={customer.email}
                    onChange={(e) =>
                        setCustomer((c) => ({ ...c, email: e.target.value }))
                    }
                    type="email"
                    required
                />
            </div>

            <h3>Items</h3>
            {items.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                        value={item.id}
                        onChange={(e) => updateItem(idx, 'id', e.target.value)}
                        placeholder="Item ID"
                    />
                    <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                            updateItem(idx, 'quantity', Number(e.target.value))
                        }
                        style={{ width: 60 }}
                    />
                    <button type="button" onClick={() => removeItem(idx)}>
                        Remove
                    </button>
                </div>
            ))}

            <button type="button" onClick={addItem}>
                Add Item
            </button>

            <div style={{ marginTop: '1rem' }}>
                <button type="submit" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit Order'}
                </button>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {result && (
                <pre style={{ marginTop: '1rem' }}>
                    {JSON.stringify(result, null, 2)}
                </pre>
            )}
        </form>
    );
};
