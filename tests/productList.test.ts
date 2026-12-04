/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('Products List page loads successfully', async () => {
    const response = await fetch(
        'http://localhost:3000/productsList'
    );

    expect(response.status).toBe(200);
});

test('Products List page contains correct heading', async () => {
    const response = await fetch(
        'http://localhost:3000/productsList'
    );

    const html = await response.text();

    expect(html).toContain('- Products List -');
});

test('Products List page contains table headings', async () => {
    const response = await fetch(
        'http://localhost:3000/productsList'
    );

    const html = await response.text();

    expect(html).toContain('<th>Brand</th>');
    expect(html).toContain('<th>Model</th>');
    expect(html).toContain('<th>Price</th>');
    expect(html).toContain('<th>Description</th>');
});

test('Products List contains Add New Product link', async () => {
    const response = await fetch(
        'http://localhost:3000/productsList'
    );

    const html = await response.text();

    expect(html).toContain('Add New Product');
    expect(html).toContain('href="/addProduct"');
});