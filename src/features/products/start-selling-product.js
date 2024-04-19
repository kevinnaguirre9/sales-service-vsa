const ProductModel = require('../../models/product/product');
const sequelize = require("../../infrastructure/database/db-connection");
const { OutboxMessageRepository } = require('../../infrastructure/message-bus/outbox-message-repository');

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


class StartSellingProductCommand {

    /**
     * @param {string} productId
     * @param {number} price
     */
    constructor(productId, price) {
        this.productId = productId;
        this.price = price;
    }
}


class StartSellingProductHandler {

    /**
     * @param {OutboxMessageRepository} outboxMessageRepository
     */
    constructor(outboxMessageRepository) {
        this.outbox = outboxMessageRepository;
    }

    /**
     * @param { StartSellingProductCommand } command
     * @returns {Promise<void>}
     */
    async handle(command) {

        await sequelize.transaction(async (t) => {

            const product = ProductModel.startSelling(command.productId, command.price);

            await product.save({transaction: t});

            await this.outbox.store(product.events, {transaction: t});
        });
    }
}

module.exports = {
    StartSellingProductHttpController,
    StartSellingProductHandler,
}