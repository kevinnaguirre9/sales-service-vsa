//Bootstrap service
require("dotenv").config();

const sequelize = require('../../../config/db-connection');
const container = require('../../../providers/app-service-provider');
const { OutboxMessageRelay } = require('../../infrastructure/message-bus/outbox-message-relay');


const outboxMessageRelayExecutor = async () => {
    try {
        /**
         * @type {OutboxMessageRelay} outboxMessageRelay
         */
        const outboxMessageRelay = container.resolve('outboxMessageRelay');

        await outboxMessageRelay.execute(10);

    } catch (error) {
        console.error('Error while executing outbox message relay:', error);
        process.exit(1);
    }
}

sequelize.authenticate()
    .then(async () => {
        await outboxMessageRelayExecutor();
        process.exit(0);
    }).catch(err => {
        console.error('Unable to connect to DB. Cancelling messages dispatch:', err);
        process.exit(1);
    });