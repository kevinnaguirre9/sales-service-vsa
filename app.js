const express = require('express');

// const routes = require('./Api/Routes');

const { scopePerRequest } = require('awilix-express');

// const container = require('./providers/Provider');

const app = express();

// Registra el contenedor en la aplicación Express
// app.use(scopePerRequest(container));

app.get('/', (req, res) => {
    res.send('Hello World!')
})

// define route
// app.use('/', routes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is up and running on port ${PORT}`);
});