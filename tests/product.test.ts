/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('Update Product page loads successfully', async () => {
    const response = await fetch(
        'http://localhost:3000/product'
    );

    expect(response.status).toBe(200);
});

test.each([
    'Brand',
    'Model',
    'Price',
    'Description',
    'URL'
])('Update Product contains %s input', async (field) => {
    const response = await fetch(
        'http://localhost:3000/product'
    );

    const html = await response.text();

    expect(html).toContain(`placeholder="${field}"`);
});

test('Update Product contains update button', async () => {
    const response = await fetch(
        'http://localhost:3000/product'
    );

    const html = await response.text();

    expect(html).toContain('Update Product');
});