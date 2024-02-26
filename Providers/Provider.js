// container.js

const { createContainer, asClass } = require('awilix');

// Crea el contenedor
const container = createContainer().createScope();

container.loadModules([
    // Carga los servicios
    ['src/Feature/**/*.js', asClass],
    // Carga los controladores
    ['Api/Controllers/**/*.js', asClass],
]);

module.exports = container;