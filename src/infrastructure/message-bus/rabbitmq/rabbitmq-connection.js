//rabbitmq connection class with queues and exchanges capabilities

const amqp = require('amqplib');

class RabbitMQConnection {

    /**
     *
     * @param {string} uri
     */
    constructor(uri) {
        this.uri = uri;
    }

    async connect() {
        return await amqp.connect(this.uri);
    }

    async createChannel(connection) {
        return await connection.createChannel();
    }

    async assertQueue(channel, queue) {
        return await channel.assertQueue(queue);
    }

    async assertExchange(channel, exchange, type) {
        return await channel.assertExchange(exchange, type);
    }

    async bindQueue(channel, queue, exchange, routingKey) {
        return await channel.bindQueue(queue, exchange, routingKey);
    }

    async sendToQueue(channel, queue, message) {
        return await channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
    }
}