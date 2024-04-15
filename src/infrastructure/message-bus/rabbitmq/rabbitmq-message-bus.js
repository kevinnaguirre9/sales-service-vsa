const RabbitMQConnection = require('./rabbitmq-connection');
const sequelize = require("../../../../config/db-connection");

class RabbitMQMessageBus {

    /**
     * @param {RabbitMQConnection} rabbitmqConnection
     */
    constructor(rabbitmqConnection) {
        this.connection = rabbitmqConnection;
    }

    async send(message) {
        console.log('sending message', message);
    }

    async sendLocal(message) {
        console.log('sending message to local queue', message);
    }

    /**
     * @param {OutboxMessage[]} messages
     * @returns {Promise<void>}
     */
    async publish(messages) {
        if (!messages.length > 0) {
            return;
        }

        //@todo: maybe use a setTimeout and just connect once
        // that is, no scheduled job would be needed.
        this.connection.connect();

        for(const message of messages) {
            await this.publisher()(message);
        }

        this.connection.close();
    }

    publisher() {
        return async (outboxMessage) => {
            try {
                await this.connection.publish(outboxMessage.getBody());

                //@todo: ack handler callback
                await outboxMessage.markAsSent();
                await outboxMessage.save();
            } catch (error) {
                console.error(
                    `Error while dispatching message ${outboxMessage.type} with id ${outboxMessage.messageId}`,
                    error
                );
            }
        }
    }
}

module.exports = RabbitMQMessageBus;