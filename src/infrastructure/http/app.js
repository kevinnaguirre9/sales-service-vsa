require("dotenv").config();

const express = require('express');
const sequelize = require('../database/db-connection');

const { scopePerRequest } = require('awilix-express');
const container = require('../providers/app-service-provider');
const routes = require('../../features/routes');

const app = express();

app.use(express.json({ extended: true }));
app.use(express.urlencoded({ extended: true }));
app.use(scopePerRequest(container));

app.get('/', (req, res) => { res.send('Server is up and running!') });
app.use('/api/v1', routes);

const PORT = process.env.APP_PORT || 3000;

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