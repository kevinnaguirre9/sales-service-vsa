// controllersContainer.js
const { createContainer, asClass } = require('awilix');
const SomeController = require('./controllers/SomeController');

const controllersContainer = createContainer();

controllersContainer.register({
    someController: asClass(SomeController),
});

module.exports = controllersContainer;
