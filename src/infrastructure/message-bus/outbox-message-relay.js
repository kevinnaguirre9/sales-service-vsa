const { OutboxMessageRepository } = require('../../infrastructure/message-bus/outbox-message-repository');
const { RabbitMQMessageBus } = require('./rabbitmq/rabbitmq-message-bus');
const sequelize = require("../../../config/db-connection");

class OutboxMessageRelay {

    /**
     * @param {OutboxMessageRepository} outboxMessageRepository
     * @param {RabbitMQMessageBus} rabbitmqMessageBus
     */
    constructor(
        outboxMessageRepository,
        rabbitmqMessageBus
    ) {
        this.outbox = outboxMessageRepository;
        this.messageBus = rabbitmqMessageBus;
    }

    async execute(maxMessages) {
        const messages = await this.outbox.getUnsentMessages(maxMessages);

        console.info(`Found ${messages.length} unsent messages`)

        await this.messageBus.publish(messages);

        console.info('Done publishing messages');
    }
}

module.exports = OutboxMessageRelay;