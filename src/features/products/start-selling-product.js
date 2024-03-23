const ProductModel = require('../../models/product/product');
// const EventCollector = require('../../models/common/events-collector');

class StartSellingProductHttpController {

    /**
     * @param {StartSellingProductHandler} startSellingProductHandler
     */
    constructor(startSellingProductHandler) {
        this.handler = startSellingProductHandler;
    }

    async handle(req, res) {
        const { product_id, price } = req.body;

        const command = new StartSellingProductCommand(product_id, price);

        await this.handler.handle(command);

        res.status(200).send('Product is now for sale');
    }
}

//If the nature of starting selling a product is message-driven,
// then we can add a processor class over here
// and export it as part of the module.
class StartSellingProductProcessor {}


//@TODO: use something like https://github.com/typestack/class-validator
//@see also https://github.com/typestack/class-transformer
//@see also https://docs.nestjs.com/techniques/validation#auto-validation
class StartSellingProductCommandValidator {}


class StartSellingProductCommand {
    /**
     *
     * @param {string} productId
     * @param {number} price
     */
    constructor(productId, price) {
        this.productId = productId; //productId comes from clients so that we can use it for deduplication
        this.price = price;
    }
}


class StartSellingProductHandler {

    /**
     * @param { StartSellingProductCommand } command
     * @returns {Promise<void>}
     */
    async handle(command) {

        const product = ProductModel.startSelling(command.productId, command.price);

        await product.save();

        //TODO: transactional outbox
        //TODO: save events here or add an HTTP middleware to save events from a kind of PendingEvents collection.
        // Product.events.forEach(Event => Event.save());
    }
}

module.exports = {
    StartSellingProductHttpController,
    StartSellingProductProcessor,
    StartSellingProductHandler,
}