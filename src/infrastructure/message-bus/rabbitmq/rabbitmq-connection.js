
class RabbitMQConnection {

    connect() {
        console.log('connecting to RabbitMQ');
    }

    publish(message) {
        console.log('publishing message', message);
    }

    close() {
        console.log('closing RabbitMQ connection');
    }
}

module.exports = RabbitMQConnection;