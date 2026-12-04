/** @jest-environment node */

import { NextRequest } from 'next/server';
import { GET } from '@/app/api/getOne/route';
import { db, authenticate } from '@/lib/database';

jest.mock('../lib/database', () => ({
    authenticate: jest.fn(),
    db: {
        collection: jest.fn(),
    },
}));

const mockGetOne = jest.fn();

beforeEach(() => {
    mockGetOne.mockReset();

    (authenticate as jest.Mock).mockResolvedValue(undefined);

    (db.collection as jest.Mock).mockReturnValue({
        getOne: mockGetOne,
    });
});

test('getOne returns correct product', async () => {
    const product = {
        id: 'test123',
        brand: 'Dell',
        model: 'Latitude 5440',
        price: 899,
        description: 'Test laptop',
    };

    mockGetOne.mockResolvedValue(product);

    const request = new NextRequest(
        'http://localhost:3000/api/getOne?id=test123'
    );

    const response = await GET(request);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(product);

    expect(mockGetOne).toHaveBeenCalledWith('test123');
});

test('getOne rejects missing ID', async () => {
    const request = new NextRequest(
        'http://localhost:3000/api/getOne'
    );

    const response = await GET(request);

    expect(response.status).toBe(400);

    expect(await response.json()).toEqual({
        error: 'ID is required',
    });

    expect(mockGetOne).not.toHaveBeenCalled();
});

test('getOne throws error for nonexistent product', async () => {
    mockGetOne.mockRejectedValue(
        new Error('Product not found')
    );

    const request = new NextRequest(
        'http://localhost:3000/api/getOne?id=invalid'
    );

    await expect(GET(request)).rejects.toThrow(
        'Product not found'
    );
});