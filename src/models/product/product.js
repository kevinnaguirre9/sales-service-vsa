const sequelize = require("../../../config/db-connection");
const { Model, DataTypes, Sequelize } = require("sequelize");
// import { v4 as uuidv4 } from 'uuid';

const EventCollector = require('../common/events-collector');
const {
    ProductAvailableForSale,
    FlashSaleStarted,
    ProductPriceIncreased,
    ProductPriceDecreased,
    ProductNotAvailableForSale
} = require('./product-events');

class Product extends Model {

    events = [];

    static startSelling(productId, price) {
        const product = Product.build({
            productId: productId,
            price: price,
            forSale: true
        });

        product.events.push(new ProductAvailableForSale(product.productId));
        // EventCollector.recordThat(new ProductAvailableForSale(this.productId));

        return product;
    }

    increaseProductPrice(increaseBy) {
        this.price += increaseBy;
        EventCollector.recordThat(new ProductPriceIncreased(this.productId, increaseBy));
    }

    decreaseProductPrice(decreaseBy) {
        //@TODO Value Object (amount, currency) with amount greater than 0 validation
        //@TODO e.g. this.price = this.price.decreaseBy(-15.5),
        //@TODO which will return a new instance of the VO.
        this.price += decreaseBy;
        EventCollector.recordThat(new ProductPriceDecreased(this.productId, decreaseBy));
    }

    flashSale(price, duration) {

        if (price >= this.price) {
            throw new Error('Flash sale price must be lower than the current price.');
        }

        this.price = price;

        EventCollector.recordThat(new FlashSaleStarted(this.productId, new Date() + duration));
    }

    markProductAsNotForSale() {
        if (!this.forSale) {
            throw new Error('Product is already not for sale.');
        }

        this.forSale = false;
        EventCollector.recordThat(new ProductNotAvailableForSale(this.productId));
    }

    markProductAsForSale() {
        if (this.forSale) {
            throw new Error('Product is already for sale.');
        }

        this.forSale = true;
        EventCollector.recordThat(new ProductAvailableForSale(this.productId));
    }
}

/**
 * The Product model on the Sales context is just composed
 * by the productId, price and forSale fields.
 * All product details reside in the
 * Product Catalog context.
 */
Product.init({
    productId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL,
        allowNull: false
    },
    forSale: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    }
}, {
    sequelize,
    underscored: true,
    timestamps: false,
    modelName: 'Product',
});

module.exports = Product;