/// <reference types="cypress"/>
let token
beforeEach(() => {
    cy.geraToken('admin@biblioteca.com', 'admin123').then(tkn => {
        token = tkn
    })
});

describe('GET - Teste de Api - Catalogo de livros', () => {

    it('Deve listar livros com sucesso', () => {
        cy.api({
            method: 'GET',
            url: 'books',
            headers: { 'Authorization': token }

        }).should(response => {
            expect(response.status).to.equal(200)
        })
    });

    it('Deve validar propriedades de um Livro', () => {
        cy.api({
            method: 'GET',
            url: 'books',
            headers: { 'Authorization': token }


        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.books[0]).to.have.property('id')
            expect(response.body.books[0]).to.have.property('title')
            expect(response.body.books[0]).to.have.property('category')
        })
    });

    it('Deve listar livros com sucesso usando filtro - parametros', () => {
        cy.api({
            method: "GET",
            url: 'books',
            headers: { "Authorization": token },
            qs: {
                page: 1,
                limit: 20,
                search: 'Livro'
            }
        }).should(response => {
            expect(response.status).to.equal(200)
        })


    });

    it('Deve listar um livro com sucesso buscando por ID', () => {
        cy.api({
            method: 'GET',
            url: 'books/10',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
        })

    });


});

describe('POST - Teste de API - Catalogo de livros', () => {
    it('Deve cadastrar um livro com sucesso', () => {
        let title = `Fluzao${Date.now()}`
        cy.api({
            method: 'POST',
            url: 'books',
            headers: { 'Authorization': token },
            body: {
                "title": title,
                "author": "Fábio Pinheiro",
                "category": "Literatura Brasileira",

            }

        }).should(response => {
            expect(response.status).to.equal(201)
            expect(response.body.message).to.equal('Livro criado com sucesso.')

        })
    })

    it('Deve validar um livro cadastrado sem titulo', () => {
        cy.api({
            method: 'POST',
            url: 'books',
            headers: { 'Authorization': token },
            body: {
                "title": "",
                "author": "Fábio Pinheiro",
                "category": "Literatura Brasileira",
            },
            failOnStatusCode: false
        }).should(response => {
            expect(response.status).to.equal(400)

        })
    });

});



describe('PUT - Teste de API - Catalogo de livros', () => {
    it('Deve atualizar livro com sucesso', () => {
        let title = `Fluzao${Date.now()}`
        let author = `Fabio pinheiro${Date.now()}`
        let category = `Literatura brasileira${Date.now()}`
        cy.cadastrarLivro(token,title, author, category).then(bookId => {
            cy.api({
                method: 'PUT',
                url: 'books/' + bookId,
                headers: { 'Authorization': token },
                body: {
                    title: title,
                    author: author,
                    category: category
                }
            }).should(response => {
                expect(response.status).to.equal(200)
                expect(response.body.message).to.equal('Livro atualizado com sucesso.')
            })

        })

    });

})

describe('DELETE - Teste de API - catalogo de livros', () => {

    it('Deve excluir um livro com sucesso', () => {
        let title = `Fluzao${Date.now()}`
        let author = `Fabio pinheiro${Date.now()}`
        let category = `Literatura brasileira${Date.now()}`
        cy.cadastrarLivro(token,title, author, category).then(bookId => {
            cy.api({
                method: 'DELETE',
                url: `books/${bookId}`,
                headers: { 'Authorization': token },
            }).should(response => {
                expect(response.status).to.equal(200)
                expect(response.body.message).to.equal('Livro deletado com sucesso.')
            })
        })

    });

})





