const { createContainer, asClass, InjectionMode } = require('awilix');
const {
    StartSellingProductHttpController,
    StartSellingProductHandler
} = require('../src/features/products/start-selling-product');

const container = createContainer({ injectionMode: InjectionMode.CLASSIC }).createScope()

container.register({
    startSellingProductHandler: asClass(StartSellingProductHandler),
    startSellingProductController: asClass(StartSellingProductHttpController)
})

// container.loadModules([
//     ['src/*.js', asClass],
// ]);

module.exports = container;