/** @jest-environment node */

import { NextRequest } from 'next/server';
import { GET } from '@/app/api/saveData/route';
import { db, authenticate } from '@/lib/database';

jest.mock('../lib/database', () => ({
    authenticate: jest.fn(),
    db: {
        collection: jest.fn(),
    },
}));

const mockCreate = jest.fn();

const validProduct = {
    brand: 'Dell',
    model: 'Latitude 5440',
    price: '899.99',
    description: '16GB RAM',
    url: 'https://example.com/laptop.jpg',
};

function createRequest(data: Record<string, string>) {
    const params = new URLSearchParams(data);

    return new NextRequest(
        `http://localhost:3000/api/saveData?${params}`
    );
}

beforeEach(() => {
    mockCreate.mockReset();

    (authenticate as jest.Mock).mockResolvedValue(undefined);

    (db.collection as jest.Mock).mockReturnValue({
        create: mockCreate,
    });

    mockCreate.mockResolvedValue({
        id: 'test123',
        ...validProduct,
    });
});

test('saveData creates a valid product', async () => {
    const response = await GET(createRequest(validProduct));

    expect(response.status).toBe(201);

    expect(mockCreate).toHaveBeenCalledWith(validProduct);

    expect(await response.json()).toHaveProperty(
        'id', 'test123'
    );
});

test.each([
    'brand',
    'model',
    'price',
    'description',
])('saveData rejects empty %s field', async (field) => {
    const data = {
        ...validProduct,
        [field]: '',
    };

    const response = await GET(createRequest(data));

    expect(response.status).toBe(400);

    expect(await response.json()).toEqual({
        error: 'All fields required',
    });

    expect(mockCreate).not.toHaveBeenCalled();
});

test('saveData rejects whitespace-only price', async () => {
    const response = await GET(createRequest({
        ...validProduct,
        price: '   ',
    }));

    expect(response.status).toBe(400);
    expect(mockCreate).not.toHaveBeenCalled();
});

test.each([
    'A',
    'A'.repeat(1000),
    '123456',
    '*?%#@!',
    "Dell's Laptop",
    'Dell & Lenovo',
    'Laptop 💻',
])('saveData forwards model input correctly: %s', async (model) => {
    const data = {
        ...validProduct,
        model,
    };

    const response = await GET(createRequest(data));

    expect(response.status).toBe(201);
    expect(mockCreate).toHaveBeenCalledWith(data);
});

test('saveData handles database errors', async () => {
    mockCreate.mockRejectedValue(
        new Error('Database error')
    );

    const response = await GET(createRequest(validProduct));

    expect(response.status).toBe(500);

    expect(await response.json()).toEqual({
        error: 'Failed to create product',
    });
});