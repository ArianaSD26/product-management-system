/** @jest-environment node */

import { test, expect } from '@jest/globals';

test('Home page loads successfully', async () => {
    const response = await fetch('http://localhost:3000/');

    expect(response.status).toBe(200);
});

test('Home page contains products list link', async () => {
    const response = await fetch('http://localhost:3000/');
    const html = await response.text();

    expect(html).toContain('href="/productsList"');
});

test('Home page contains add product link', async () => {
    const response = await fetch('http://localhost:3000/');
    const html = await response.text();

    expect(html).toContain('href="/addProduct"');
});

test('Home page contains both images', async () => {
    const response = await fetch('http://localhost:3000/');
    const html = await response.text();

    expect(html).toContain('alt="Laptop"');
    expect(html).toContain('alt="Inventory"');
});