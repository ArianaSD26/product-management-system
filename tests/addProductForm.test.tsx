import { render, screen, fireEvent, waitFor }
    from '@testing-library/react';

import AddProduct from '@/app/addProduct/page';

const mockFetch = jest.fn();
const mockAlert = jest.spyOn(window, 'alert')
    .mockImplementation(() => {});

beforeEach(() => {
    global.fetch = mockFetch;

    mockFetch.mockReset();

    mockFetch.mockResolvedValue({
        ok: false,
    });
});

afterAll(() => {
    mockAlert.mockRestore();
});

test('Add Product form renders correctly', () => {
    render(<AddProduct />);

    expect(
        screen.getByRole('heading', {
            name: '- Add a Product -'
        })
    ).toBeInTheDocument();
});

test.each([
    ['Brand', 'Dell'],
    ['Model', 'Latitude 5440'],
    ['Price', '899.99'],
    ['Description', '16GB RAM, 512GB SSD'],
    ['URL', 'https://example.com/laptop.jpg'],
])('User can enter data into %s', (field, value) => {
    render(<AddProduct />);

    const input = screen.getByPlaceholderText(field);

    fireEvent.change(input, {
        target: { value },
    });

    expect(input).toHaveValue(value);
});

test('Add Product sends correct data to API', async () => {
    render(<AddProduct />);

    fireEvent.change(
        screen.getByPlaceholderText('Brand'),
        { target: { value: 'Dell' } }
    );

    fireEvent.change(
        screen.getByPlaceholderText('Model'),
        { target: { value: 'Latitude 5440' } }
    );

    fireEvent.change(
        screen.getByPlaceholderText('Price'),
        { target: { value: '899.99' } }
    );

    fireEvent.change(
        screen.getByPlaceholderText('Description'),
        { target: { value: 'Test laptop' } }
    );

    fireEvent.change(
        screen.getByPlaceholderText('URL'),
        {
            target: {
                value: 'https://example.com/laptop.jpg'
            }
        }
    );

    fireEvent.click(
        screen.getByRole('button', {
            name: 'Add Product'
        })
    );

    await waitFor(() => {
        expect(mockFetch).toHaveBeenCalledTimes(1);
    });

    const [url, options] = mockFetch.mock.calls[0];

    const request = new URL(url, 'http://localhost:3000');

    expect(request.pathname).toBe('/api/saveData');
    expect(request.searchParams.get('brand')).toBe('Dell');
    expect(request.searchParams.get('model')).toBe('Latitude 5440');
    expect(request.searchParams.get('price')).toBe('899.99');
    expect(request.searchParams.get('description')).toBe('Test laptop');
    expect(request.searchParams.get('url')).toBe(
        'https://example.com/laptop.jpg'
    );

    expect(options.method).toBe('GET');
});

test('Add Product displays error when API fails', async () => {
    render(<AddProduct />);

    fireEvent.click(
        screen.getByRole('button', {
            name: 'Add Product'
        })
    );

    await waitFor(() => {
        expect(mockAlert).toHaveBeenCalledWith(
            'Failed to add product.'
        );
    });
});

test.each([
    '',
    ' ',
    'A',
    'A'.repeat(1000),
    '123456',
    '*?%#@!',
    "Dell's Laptop",
    '<script>alert(1)</script>',
    'Laptop 💻',
    'Dell & Lenovo',
])('Model field handles input: %s', (value) => {
    render(<AddProduct />);

    const input = screen.getByPlaceholderText('Model');

    fireEvent.change(input, {
        target: { value },
    });

    expect(input).toHaveValue(value);
});

test.each([
    '899.99',
    '0',
    '-100',
    'abc',
    '',
    '999999999',
    '12.345',
    '*&^%',
])('Price field handles input: %s', (value) => {
    render(<AddProduct />);

    const input = screen.getByPlaceholderText('Price');

    fireEvent.change(input, {
        target: { value },
    });

    expect(input).toHaveValue(value);
});