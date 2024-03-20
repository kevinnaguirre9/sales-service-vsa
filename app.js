const express = require('express');
const sequelize = require('./config/db-connection')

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

sequelize.authenticate()
    .then(
        () => {
            // const server = http.createServer(app);
            // server.listen(port);
            app.listen(PORT, () => {
                console.log(`Server is up and running on port ${PORT}`);
            });
        },
    )
    .catch(err => {
        console.error('Unable to connect to the database:', err);
        console.error('Cancelling app server launch');
    });