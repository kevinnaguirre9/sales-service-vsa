const express = require('express');

const routes = require('./Api/Routes');

const { scopePerRequest } = require('awilix-express');

const container = require('./Providers/Provider');

const app = express();

// Registra el contenedor en la aplicación Express
app.use(scopePerRequest(container));

// define route
app.use('/', routes);

app.listen(80, () => {
    console.log('Servidor escuchando en el puerto 3000');
});