const { createContainer, asClass, InjectionMode } = require('awilix');
const {StartSellingProductHttpController,
    StartSellingProductHandler
} = require('../src/features/products/start-selling-product');
const OutboxMessageRepository = require("../src/infrastructure/message-bus/outbox-message-repository");

const container = createContainer({ injectionMode: InjectionMode.CLASSIC }).createScope()

container.register({
    startSellingProductHandler: asClass(StartSellingProductHandler),
    startSellingProductController: asClass(StartSellingProductHttpController),
    outboxMessageRepository: asClass(OutboxMessageRepository)
})

// container.loadModules([
//     ['src/*.js', asClass],
// ]);

module.exports = container;