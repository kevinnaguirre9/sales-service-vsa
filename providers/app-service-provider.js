const { createContainer, asClass } = require('awilix');
const {
    StartSellingProductHttpController,
    StartSellingProductHandler
} = require('../src/features/products/start-selling-product');

const container = createContainer().createScope();

container.register({
    startSellingProductHandler: asClass(StartSellingProductHandler),
    startSellingProductController: asClass(StartSellingProductHttpController)
})

// container.loadModules([
//     ['src/*.js', asClass],
// ]);

module.exports = container;