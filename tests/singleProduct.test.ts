/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('Single Product page loads successfully', async () => {
    const response = await fetch(
        'http://localhost:3000/singleProduct'
    );

    expect(response.status).toBe(200);
});

test('Single Product handles missing product ID', async () => {
    const response = await fetch(
        'http://localhost:3000/singleProduct'
    );

    const html = await response.text();

    expect(html).toContain('No product');
});

test('Single Product page loads with a product ID', async () => {
    const response = await fetch(
        'http://localhost:3000/singleProduct?id=test123'
    );

    expect(response.status).toBe(200);
});