/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('Add Product page loads successfully', async () => {
    const response = await fetch(
        'http://localhost:3000/addProduct'
    );

    expect(response.status).toBe(200);
});

test('Add Product page contains correct heading', async () => {
    const response = await fetch(
        'http://localhost:3000/addProduct'
    );

    const html = await response.text();

    expect(html).toContain('- Add a Product -');
});

test.each([
    'Brand',
    'Model',
    'Price',
    'Description',
    'URL'
])('Add Product contains %s input', async (field) => {
    const response = await fetch(
        'http://localhost:3000/addProduct'
    );

    const html = await response.text();

    expect(html).toContain(`placeholder="${field}"`);
});

test('Add Product contains submit button', async () => {
    const response = await fetch(
        'http://localhost:3000/addProduct'
    );

    const html = await response.text();

    expect(html).toContain('Add Product');
    expect(html).toContain('type="button"');
});