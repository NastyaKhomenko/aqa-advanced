const jsonData = require('./env.json');
const BooksController = require('./booksController')

test('Verify books list', async () => {
    const response = await BooksController.getAllBooks();

    expect(response.status).toBe(200);
    expect(response.data.books.length).toBeGreaterThan(0);
});

test('Verify book object properties', async () => {
    const response = await BooksController.getBook('9781449325862');

    expect(response.data).toHaveProperty('isbn');
    expect(response.data).toHaveProperty('title');
    expect(response.data).toHaveProperty('author');
    expect(response.data).toHaveProperty('publisher');
    expect(response.data).toHaveProperty('pages');
});

test('Verify deletion of books from the profile', async () => {
    const response = await BooksController.deleteAllBooks(jsonData.token, jsonData.userId);

    expect(response.status).toBe(204);

});

test('Verify adding a book to the profile', async () => {
    const response = await BooksController.addBookToProfile(jsonData.token, jsonData.userId, '9781449365035');

    expect(response.status).toBe(201);
    expect(response.data.books[0].isbn).toBe('9781449365035');
});

test('Verify updating a book', async () => {
    const response = await BooksController.updateBook(jsonData.token, jsonData.userId, '9781449365035', '9781449331818')

    expect(response.status).toBe(200);
    expect(response.data.books[0].isbn).toBe('9781449331818');
});
