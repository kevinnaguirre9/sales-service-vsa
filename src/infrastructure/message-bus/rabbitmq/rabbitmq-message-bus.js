//rabbitmq message message-bus with capabilities to sendLocal and Publish
//like NserviceBus

const amqp = require('amqplib');

class RabbitMQMessageBus {

    /**
     * 
     * @param {string} uri 
     */
    constructor(uri) {
        this.uri = uri;
    }

    async sendLocal(queue, message) {
        const connection = await amqp.connect(this.uri);
        const channel = await connection.createChannel();
        await channel.assertQueue(queue);
        channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
    }

    async publish(exchange, message) {

        //also check if this message needs to be routed to a specific queue
        //using the

        const connection = await amqp.connect(this.uri);
        const channel = await connection.createChannel();
        await channel.assertExchange(exchange, 'fanout');
        channel.publish(exchange, '', Buffer.from(JSON.stringify(message)));
    }
}