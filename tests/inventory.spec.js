
import { test, expect } from './fixtures.js';

test.describe('Pengujian Keranjang dan Sorting', () => {

  test('menambah dua produk dan menghapusnya dari keranjang', async ({ loggedIn, inventoryPage }) => {

    // Menambahkan dua produk
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');

    // Memastikan badge keranjang bernilai 2
    await expect(inventoryPage.cartBadge).toHaveText('2');

    // Menghapus produk pertama
    await inventoryPage.removeFromCart('Sauce Labs Backpack');

    // Memastikan badge keranjang bernilai 1
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Menghapus produk terakhir
    await inventoryPage.removeFromCart('Sauce Labs Bike Light');

    // Memastikan badge keranjang tidak tampil
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('mengurutkan nama produk dari Z ke A', async ({ loggedIn, inventoryPage }) => {

    // Mengambil nama produk sebelum sorting
    const namesBefore = await inventoryPage.itemNames.allTextContents();

    // Menyiapkan urutan nama dari Z ke A
    const expectedNames = [...namesBefore].sort((a, b) => b.localeCompare(a));

    // Melakukan sorting Z ke A
    await inventoryPage.sortBy('za');

    // Memastikan urutan nama produk sudah benar
    await expect.poll(() =>
      inventoryPage.itemNames.allTextContents()
    ).toEqual(expectedNames);
  });

  test('mengurutkan harga dari tertinggi ke terendah', async ({ loggedIn, inventoryPage }) => {

    // Mengambil harga produk sebelum sorting
    const pricesBefore = await inventoryPage.itemPrices.allTextContents();

    // Menyiapkan urutan harga dari tertinggi ke terendah
    const expectedPrices = [...pricesBefore].sort(
      (a, b) => Number(b.replace('$', '')) - Number(a.replace('$', ''))
    );

    // Melakukan sorting harga tertinggi ke terendah
    await inventoryPage.sortBy('hilo');

    // Memastikan urutan harga sudah benar
    await expect.poll(() =>
      inventoryPage.itemPrices.allTextContents()
    ).toEqual(expectedPrices);
  });

});
