/** @jest-environment node */

import { NextRequest } from 'next/server';
import { PATCH } from '@/app/api/updateProduct/route';
import { db, authenticate } from '@/lib/database';

jest.mock('../lib/database', () => ({
    authenticate: jest.fn(),
    db: {
        collection: jest.fn(),
    },
}));

const mockUpdate = jest.fn();

const validProduct = {
    id: 'test123',
    brand: 'Dell',
    model: 'Updated Latitude',
    price: '999',
    description: 'Updated description',
};

function createRequest(data: Record<string, string>) {
    return new NextRequest(
        `http://localhost:3000/api/updateProduct?${new URLSearchParams(data)}`,
        { method: 'PATCH' }
    );
}

beforeEach(() => {
    mockUpdate.mockReset();

    (authenticate as jest.Mock).mockResolvedValue(undefined);

    (db.collection as jest.Mock).mockReturnValue({
        update: mockUpdate,
    });

    mockUpdate.mockResolvedValue(validProduct);
});

test('updateProduct updates an existing product', async () => {
    const response = await PATCH(
        createRequest(validProduct)
    );

    expect(response.status).toBe(201);

    expect(mockUpdate).toHaveBeenCalledWith('test123', {
        brand: 'Dell',
        model: 'Updated Latitude',
        price: '999',
        description: 'Updated description',
    });
});

test.each([
    'id',
    'brand',
    'model',
    'price',
    'description',
])('updateProduct rejects empty %s', async (field) => {
    const response = await PATCH(createRequest({
        ...validProduct,
        [field]: '',
    }));

    expect(response.status).toBe(400);
    expect(mockUpdate).not.toHaveBeenCalled();
});

test('updateProduct handles database errors', async () => {
    mockUpdate.mockRejectedValue(
        new Error('Update failed')
    );

    const response = await PATCH(
        createRequest(validProduct)
    );

    expect(response.status).toBe(500);

    expect(await response.json()).toEqual({
        error: 'Failed to update product',
    });
});