class StartSellingProductHttpController {

    /**
     *
     * @param {StartSellingProductHandler} StartSellingProductHandler
     */
    constructor({StartSellingProductHandler}) {
        this.handler = StartSellingProductHandler;
    }

    /**
     *
     * @param req
     * @param res
     * @returns {Promise<void>}
     */
    async handle(req, res) {
        const { productId, price } = req.body;

        const command  = new StartSellingProductCommand(productId, price);

        await this.handler.handle(command);

        res.status(200).send('Product is now for sale');
    }
}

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
        this.productId = productId;
        this.price = price;
    }
}


class StartSellingProductHandler {

    /**
     * @param { StartSellingProductCommand } command
     * @returns {Promise<void>}
     */
    async handle(command) {
        const Product = Product.create(command.productId);
        Product.startSelling(command.price);
        await Product.save();
    }
}

module.exports = StartSellingProductHttpController;