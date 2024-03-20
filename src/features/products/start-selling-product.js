const router = require('express').Router();
const container = require('../../../providers/app-service-provider');

class StartSellingProductController {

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


class StartSellingProductCommand {
    constructor(productId, price) {
        this.productId = productId;
        this.price = price;
    }
}


class StartSellingProductHandler {

    /**
     * @param command
     * @returns {Promise<void>}
     */
    async handle(command) {
        const Product = Product.create(command.productId);
        Product.startSelling(command.price);
        Product.save();
    }
}

//@TODO: maybe we can just export the controller and then create a features/product/route.js which the routing logic
router.post('/', container.resolve('StartSellingProductController').handle);

module.exports = router;