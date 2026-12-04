/** @jest-environment node */

import { GET } from '@/app/api/getAll/route';
import { db, authenticate } from '@/lib/database';

jest.mock('../lib/database', () => ({
    authenticate: jest.fn(),
    db: {
        collection: jest.fn(),
    },
}));

const mockGetFullList = jest.fn();

beforeEach(() => {
    mockGetFullList.mockReset();

    (authenticate as jest.Mock).mockResolvedValue(undefined);

    (db.collection as jest.Mock).mockReturnValue({
        getFullList: mockGetFullList,
    });
});

test('getAll returns products successfully', async () => {
    const products = [
        {
            id: 'test123',
            brand: 'Dell',
            model: 'Latitude 5440',
            price: 899,
            description: 'Test laptop',
        },
    ];

    mockGetFullList.mockResolvedValue(products);

    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual(products);

    expect(authenticate).toHaveBeenCalled();
    expect(db.collection).toHaveBeenCalledWith('products');

    expect(mockGetFullList).toHaveBeenCalledWith({
        sort: '-created',
    });
});

test('getAll returns empty array when no products exist', async () => {
    mockGetFullList.mockResolvedValue([]);

    const response = await GET();

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([]);
});

test('getAll handles database errors', async () => {
    mockGetFullList.mockRejectedValue(
        new Error('Database unavailable')
    );

    const response = await GET();

    expect(response.status).toBe(500);

    expect(await response.json()).toEqual({
        error: 'Failed to fetch products',
    });
});