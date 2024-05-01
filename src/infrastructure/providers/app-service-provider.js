const { createContainer, asClass, InjectionMode } = require('awilix');
const {StartSellingProductHttpController,
    StartSellingProductHandler
} = require('../../features/products/start-selling-product');
const OutboxMessageRepository = require("../message-bus/outbox-message-repository");
const OutboxMessageRelay = require("../message-bus/outbox-message-relay");
const RabbitMQMessageBus = require("../message-bus/rabbitmq/rabbitmq-message-bus");
const RabbitMQConnection = require("../message-bus/rabbitmq/rabbitmq-connection");
const {GenerateInvoiceHandler} = require("../../features/invoice/generate-invoice-handler");
const Mailer = require("../../infrastructure/mailer/mailer");
const {SendEmailOnGeneratedInvoiceHandler} = require("../../features/invoice/send-email-on-generated-invoice-handler");

const container = createContainer({ injectionMode: InjectionMode.CLASSIC }).createScope()

container.register({
    startSellingProductHandler: asClass(StartSellingProductHandler),
    startSellingProductController: asClass(StartSellingProductHttpController),
    outboxMessageRepository: asClass(OutboxMessageRepository),
    rabbitmqConnection: asClass(RabbitMQConnection),
    rabbitmqMessageBus: asClass(RabbitMQMessageBus),
    outboxMessageRelay: asClass(OutboxMessageRelay),
    generateInvoiceHandler: asClass(GenerateInvoiceHandler),
    sendEmailOnGeneratedInvoiceHandler: asClass(SendEmailOnGeneratedInvoiceHandler),
})

// container.loadModules([
//     ['src/*.js', asClass],
// ]);

module.exports = container;