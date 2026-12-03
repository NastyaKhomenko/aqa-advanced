const axios = require('axios');
const jsonData = require('./env.json');

class BooksController {
    async getAllBooks(){
        return await axios.get(`${jsonData.baseUrl}/BookStore/v1/Books`);
    }

    async getBook(isbn) {
        return await axios.get(`${jsonData.baseUrl}/BookStore/v1/Book?ISBN=${isbn}`);
    }

    async deleteAllBooks(token, userId){
        return await axios.delete(`${jsonData.baseUrl}/BookStore/v1/Books?UserId=${userId}`,
            {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        }
        );
    }

    async addBookToProfile(token, userId, isbn){
         return await axios.post(`${jsonData.baseUrl}/BookStore/v1/Books`,
        {
            userId: `${userId}`,
            collectionOfIsbns: [
                {
                    isbn: `${isbn}`
                }
            ]
        },
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        }
    );
    }

    async updateBook(token, userId, oldIsbn, newIsbn){
        return await axios.put(`${jsonData.baseUrl}/BookStore/v1/Books/${oldIsbn}`,
            {
            userId: `${userId}`,
            isbn: `${newIsbn}`
        },
        {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        }
    );
    }
}
module.exports = new BooksController();