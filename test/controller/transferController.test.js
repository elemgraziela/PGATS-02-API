//Bilbiotecas
const request = require('supertest');
const sinon = require('sinon');
const { expect } = require('chai');

//Aplicação
const app = require('../../app');

//Testes
describe('Transfer Controller', () =>{
    describe('POST /transfers', () => {

        it('Quando informo destinatário e remetente inexistente recebo 400', async () =>{
            const resposta = await request (app)
                .post('/transfers')
                .send({
                    from:"Elem",
                    to: "Ana",
                    value: 100
                });

            expect(resposta.status).to.equal(400);
               

        })

    });

} );