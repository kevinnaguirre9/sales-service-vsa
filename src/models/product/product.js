const EventCollector = require('../common/events-collector');
const {
    ProductAvailableForSale,
    FlashSaleStarted,
    ProductPriceIncreased,
    ProductPriceDecreased,
    ProductNotAvailableForSale
} = require('./product-events');

class Product {

    static startSelling(productId, price) {
        const Product = new Product();

        this.productId = productId;
        this.price = price;
        this.forSale = true;

        EventCollector.recordThat(new ProductAvailableForSale(this.productId));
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