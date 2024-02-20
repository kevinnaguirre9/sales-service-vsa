const express = require('express');

const routes = require('./routes');

const app = express();

// define route
app.use('/', routes);

app.listen(3000, () => {
    console.log('Servidor escuchando en el puerto 3000');
});