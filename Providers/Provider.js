// providers.js


const CreateStudentService = require('../src/Feature/Student/CreateStudentService');
const PostStudent = require('../Api/Controllers/Student/PostStudent');
const {asClass} = require('awilix');

// container.js

const { createContainer } = require('awilix');

// Crea el contenedor
const container = createContainer();

module.exports = container;

// Registra los servicios en el contenedor
container.register({
    CreateStudentService: asClass(CreateStudentService),
    // Registra otros servicios
});

// Registra el controlador en el contenedor
container.register({
    PostStudent: asClass(PostStudent),
});

container.resolve('PostStudent');

module.exports = container;