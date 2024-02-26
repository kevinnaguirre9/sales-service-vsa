// servicesContainer.js
const { createContainer, asClass } = require('awilix');
const CreateStudentService = require('../src/Feature/Student/CreateStudentService');

const servicesContainer = createContainer();
servicesContainer.register({
    CreateStudentService: asClass(CreateStudentService),
});

module.exports = servicesContainer;