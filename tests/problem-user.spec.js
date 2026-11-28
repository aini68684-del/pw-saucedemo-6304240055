
import { test, expect, PASSWORD } from './fixtures.js';

test.describe('Pengujian Problem User', () => {

    const users = ['standard_user', 'problem_user'];

    for (const username of users) {
        test(`${username} dapat sorting dan checkout sampai Overview`, async ({
            loginPage,
            inventoryPage,
            cartPage,
            checkoutPage,
            page,
        }) => {

            // Bug yang ditemukan: problem_user tidak mengurutkan harga dengan benar.
            // Kegagalan pada assertion sorting untuk user ini memang diharapkan.
            test.fail(
                username === 'problem_user',
                'problem_user memiliki bug pada fitur sorting harga'
            );

            // Login menggunakan akun yang sedang diuji
            await loginPage.goto();
            await loginPage.login(username, PASSWORD);

            // Menunggu halaman daftar produk tampil
            await expect(inventoryPage.title).toHaveText('Products');

            // Menunggu harga produk tersedia
            await expect(inventoryPage.itemPrices.first()).toBeVisible();

            // Mengambil harga sebelum sorting
            const pricesBefore = await inventoryPage.itemPrices.allTextContents();

            // Menyiapkan urutan harga dari termurah ke termahal
            const expectedPrices = [...pricesBefore].sort(
                (a, b) => Number(a.replace('$', '')) - Number(b.replace('$', ''))
            );

            // Mengurutkan harga dari termurah ke termahal
            await inventoryPage.sortBy('lohi');

            // Memastikan harga sudah terurut
            await expect.poll(() =>
                inventoryPage.itemPrices.allTextContents()
            ).toEqual(expectedPrices);

            // Menambahkan produk ke keranjang
            await inventoryPage.addToCart('Sauce Labs Backpack');

            // Membuka keranjang dan checkout
            await inventoryPage.openCart();
            await cartPage.checkout();

            // Mengisi informasi checkout
            await checkoutPage.fillInformation({
                firstName: 'Budi',
                lastName: 'Santoso',
                postalCode: '28711',
            });

            // Memastikan berhasil sampai halaman Overview
            await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');

        });
    }

});
