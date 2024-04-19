const sequelize = require("../../infrastructure/database/db-connection");
const { Model, DataTypes, Sequelize } = require("sequelize");
const {
    ProductAvailableForSale,
    FlashSaleStarted,
    ProductPriceIncreased,
    ProductPriceDecreased,
    ProductNotAvailableForSale
} = require('./product-events');
const { Event } = require('../../models/common/messages');

class Product extends Model {

    /**
     * @type {Event[]}
     */
    events = [];

    static startSelling(productId, price) {
        const product = Product.build({
            productId: productId,
            price: price,
            forSale: true
        });

        // EventCollector.recordThat(new ProductAvailableForSale(this.productId));
        product.events.push(new ProductAvailableForSale(product.productId));

        return product;
    }

    increaseProductPrice(increaseBy) {
        this.price += increaseBy;
        this.events.push(new ProductPriceIncreased(this.productId, increaseBy));
    }

    decreaseProductPrice(decreaseBy) {
        //@TODO Value Object (amount, currency) with amount greater than 0 validation
        //@TODO e.g. this.price = this.price.decreaseBy(-15.5),
        //@TODO which will return a new instance of the VO.
        this.price += decreaseBy;
        this.events.push(new ProductPriceDecreased(this.productId, decreaseBy));
    }

    flashSale(price, duration) {

        if (price >= this.price) {
            throw new Error('Flash sale price must be lower than the current price.');
        }

        this.price = price;

        this.events.push(new FlashSaleStarted(this.productId, new Date() + duration));
    }

    markProductAsNotForSale() {
        if (!this.forSale) {
            throw new Error('Product is already not for sale.');
        }

        this.forSale = false;
        this.events.push(new ProductNotAvailableForSale(this.productId));
    }

    markProductAsForSale() {
        if (this.forSale) {
            throw new Error('Product is already for sale.');
        }

        this.forSale = true;
        this.events.push(new ProductAvailableForSale(this.productId));
    }
}

Product.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    productId: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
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