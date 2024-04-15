const { createContainer, asClass, InjectionMode } = require('awilix');
const {StartSellingProductHttpController,
    StartSellingProductHandler
} = require('../src/features/products/start-selling-product');
const OutboxMessageRepository = require("../src/infrastructure/message-bus/outbox-message-repository");
const OutboxMessageRelay = require("../src/infrastructure/message-bus/outbox-message-relay");
const RabbitMQMessageBus = require("../src/infrastructure/message-bus/rabbitmq/rabbitmq-message-bus");
const RabbitMQConnection = require("../src/infrastructure/message-bus/rabbitmq/rabbitmq-connection");

const container = createContainer({ injectionMode: InjectionMode.CLASSIC }).createScope()

container.register({
    startSellingProductHandler: asClass(StartSellingProductHandler),
    startSellingProductController: asClass(StartSellingProductHttpController),
    outboxMessageRepository: asClass(OutboxMessageRepository),
    rabbitmqConnection: asClass(RabbitMQConnection),
    rabbitmqMessageBus: asClass(RabbitMQMessageBus),
    outboxMessageRelay: asClass(OutboxMessageRelay),
})

// container.loadModules([
//     ['src/*.js', asClass],
// ]);

module.exports = container;