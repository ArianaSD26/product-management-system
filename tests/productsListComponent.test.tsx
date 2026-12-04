import { render, screen, fireEvent, waitFor }
    from '@testing-library/react';

import ProductsList from '@/app/productsList/page';

jest.mock('next/image', () => ({
    __esModule: true,
    default: (props: any) => <img {...props} />,
}));

const products = [
    {
        id: 'test123',
        brand: 'Dell',
        model: 'Latitude 5440',
        price: 899,
        description: '16GB RAM',
        url: 'https://example.com/dell.jpg',
    },
    {
        id: 'test456',
        brand: 'Lenovo',
        model: 'ThinkPad T14',
        price: 1099,
        description: '32GB RAM',
        url: 'https://example.com/lenovo.jpg',
    },
];

const mockFetch = jest.fn();

beforeEach(() => {
    global.fetch = mockFetch;

    mockFetch.mockReset();

    mockFetch.mockResolvedValue({
        ok: true,
        json: async () => products,
    });
});

test('Products List fetches products from API', async () => {
    render(<ProductsList />);

    await screen.findByText('Latitude 5440');

    expect(mockFetch).toHaveBeenCalledWith('/api/getAll');
});

test('Products List displays laptop details', async () => {
    render(<ProductsList />);

    expect(
        await screen.findByText('Latitude 5440')
    ).toBeInTheDocument();

    expect(screen.getByText('Dell')).toBeInTheDocument();
    expect(screen.getByText('€899')).toBeInTheDocument();
    expect(screen.getByText('16GB RAM')).toBeInTheDocument();

    expect(
        screen.getByText('ThinkPad T14')
    ).toBeInTheDocument();
});

test('Products List displays correct number of products', async () => {
    render(<ProductsList />);

    await screen.findByText('Latitude 5440');

    expect(screen.getAllByRole('row')).toHaveLength(3);
});

test('Products List contains correct View link', async () => {
    render(<ProductsList />);

    await screen.findByText('Latitude 5440');

    expect(screen.getAllByRole('link', { name: 'View' })[0])
        .toHaveAttribute('href', '/singleProduct?id=test123');
});

test('Products List contains correct Update link', async () => {
    render(<ProductsList />);

    await screen.findByText('Latitude 5440');

    expect(screen.getAllByRole('link', { name: 'Update' })[0])
        .toHaveAttribute('href', '/product?id=test123');
});

test('Products List handles empty database', async () => {
    mockFetch.mockResolvedValue({
        ok: true,
        json: async () => [],
    });

    render(<ProductsList />);

    await waitFor(() => {
        expect(mockFetch).toHaveBeenCalled();
    });

    expect(screen.getAllByRole('row')).toHaveLength(1);
});

test('Delete button sends correct product ID', async () => {
    const alertSpy = jest.spyOn(window, 'alert')
        .mockImplementation(() => {});

    mockFetch.mockResolvedValueOnce({
        json: async () => products,
    });

    mockFetch.mockResolvedValueOnce({
        ok: false,
    });

    try {
        render(<ProductsList />);

        await screen.findByText('Latitude 5440');

        fireEvent.click(
            screen.getAllByRole('button', {
                name: 'Delete'
            })[0]
        );

        await waitFor(() => {
            expect(mockFetch).toHaveBeenCalledWith(
                '/api/deleteProduct?id=test123',
                { method: 'DELETE' }
            );

            expect(alertSpy).toHaveBeenCalledWith(
                'Failed to delete product.'
            );
        });
    } finally {
        alertSpy.mockRestore();
    }
});