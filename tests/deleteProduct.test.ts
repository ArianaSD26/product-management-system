/** @jest-environment node */

import { NextRequest } from 'next/server';
import { DELETE } from '@/app/api/deleteProduct/route';
import { db, authenticate } from '@/lib/database';

jest.mock('../lib/database', () => ({
    authenticate: jest.fn(),
    db: {
        collection: jest.fn(),
    },
}));

const mockDelete = jest.fn();

beforeEach(() => {
    mockDelete.mockReset();

    (authenticate as jest.Mock).mockResolvedValue(undefined);

    (db.collection as jest.Mock).mockReturnValue({
        delete: mockDelete,
    });

    mockDelete.mockResolvedValue(true);
});

test('deleteProduct deletes correct product', async () => {
    const request = new NextRequest(
        'http://localhost:3000/api/deleteProduct?id=test123',
        { method: 'DELETE' }
    );

    const response = await DELETE(request);

    expect(response.status).toBe(201);
    expect(mockDelete).toHaveBeenCalledWith('test123');
    expect(await response.json()).toBe(true);
});

test('deleteProduct rejects missing ID', async () => {
    const request = new NextRequest(
        'http://localhost:3000/api/deleteProduct',
        { method: 'DELETE' }
    );

    const response = await DELETE(request);

    expect(response.status).toBe(400);

    expect(await response.json()).toEqual({
        error: 'ID is required',
    });

    expect(mockDelete).not.toHaveBeenCalled();
});

test('deleteProduct handles database errors', async () => {
    mockDelete.mockRejectedValue(
        new Error('Delete failed')
    );

    const request = new NextRequest(
        'http://localhost:3000/api/deleteProduct?id=invalid',
        { method: 'DELETE' }
    );

    const response = await DELETE(request);

    expect(response.status).toBe(500);

    expect(await response.json()).toEqual({
        error: 'Failed to create product',
    });
});