/** @jest-environment node */

const BASE_URL = 'http://localhost:3000';

jest.setTimeout(30000);

test('Product can be created, retrieved, updated and deleted', async () => {
    let productId = '';

    const product = {
        brand: 'Dell',
        model: `Jest-Test-${Date.now()}`,
        price: '899',
        description: 'Temporary automated test product',
        url: 'https://inventory1.b-cdn.net/homeImage1.jpg',
    };

    try {
        // CREATE
        const createResponse = await fetch(
            `${BASE_URL}/api/saveData?${new URLSearchParams(product)}`
        );

        const created = await createResponse.json();

        productId = created.id || '';

        expect(createResponse.status).toBe(201);
        expect(productId).not.toBe('');

        // READ
        const readResponse = await fetch(
            `${BASE_URL}/api/getOne?id=${productId}`
        );

        expect(readResponse.status).toBe(200);

        const savedProduct = await readResponse.json();

        expect(savedProduct.brand).toBe(product.brand);
        expect(savedProduct.model).toBe(product.model);
        expect(Number(savedProduct.price)).toBe(899);
        expect(savedProduct.description).toBe(product.description);

        // UPDATE
        const updatedProduct = {
            ...product,
            id: productId,
            price: '1099',
            description: 'Updated test description',
        };

        const updateResponse = await fetch(
            `${BASE_URL}/api/updateProduct?${new URLSearchParams(updatedProduct)}`,
            { method: 'PATCH' }
        );

        expect(updateResponse.status).toBe(201);

        const updatedResponse = await fetch(
            `${BASE_URL}/api/getOne?id=${productId}`
        );

        expect(updatedResponse.status).toBe(200);

        const updated = await updatedResponse.json();

        expect(Number(updated.price)).toBe(1099);
        expect(updated.description).toBe(
            'Updated test description'
        );

        // DELETE
        const deleteResponse = await fetch(
            `${BASE_URL}/api/deleteProduct?id=${productId}`,
            { method: 'DELETE' }
        );

        expect(deleteResponse.status).toBe(201);

        // VERIFY DELETION
        const allResponse = await fetch(
            `${BASE_URL}/api/getAll`
        );

        expect(allResponse.status).toBe(200);

        const products = await allResponse.json();

        expect(
            products.some(
                (p: any) => p.id === productId
            )
        ).toBe(false);

        productId = '';

    } finally {
        // Attempt cleanup if an earlier assertion fails
        if (productId) {
            const cleanup = await fetch(
                `${BASE_URL}/api/deleteProduct?id=${productId}`,
                { method: 'DELETE' }
            );

            if (!cleanup.ok) {
                console.error(
                    'Could not clean up test product:', productId
                );
            }
        }
    }
});