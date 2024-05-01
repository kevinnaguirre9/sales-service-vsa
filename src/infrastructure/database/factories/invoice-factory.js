const { Factory } = require('rosie');
const { faker } = require('@faker-js/faker');
const { v4: uuidv4 } = require('uuid');

const InvoiceFactory = new Factory()
    .attr('ammount', () => faker.number.int())
    .attr('uuid', () => uuidv4())
    .attr('productsId', () => [uuidv4()]);

module.exports = InvoiceFactory;