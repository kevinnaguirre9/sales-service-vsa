const { Event } = require('../common/messages');

class ProductAvailableForSale extends Event {

    type = 'product_available_for_sale';

    constructor(productId) {
        super()
        this.productId = productId;
    }

    getBody() {
        return {
            product: {
                product_id: this.productId
            }
        }
    }
}


class FlashSaleStarted extends Event {

    type = 'flash_sale_started';

    /**
     *
     * @param productId
     * @param endDate
     */
    constructor(productId, endDate) {
        super()
        this.productId = productId;
        this.endDate = endDate;
    }

    getBody() {
        return {
            product: {
                product_id: this.productId,
                end_date: this.endDate
            }
        }
    }
}


class ProductPriceIncreased extends Event {

    type = 'product_price_increased';

    /**
     *
     * @param productId
     * @param increasedBy
     */
    constructor(productId, increasedBy) {
        super()
        this.productId = productId;
        this.increasedBy = increasedBy;
    }

    getBody() {
        return {
            product: {
                product_id: this.productId,
                increased_by: this.increasedBy
            }
        }
    }
}

class ProductPriceDecreased extends Event {

    type = 'product_price_decreased';

    /**
     *
     * @param productId
     * @param decreasedBy
     */
    constructor(productId, decreasedBy) {
        super()
        this.productId = productId;
        this.decreasedBy = decreasedBy;
    }

    getBody() {
        return {
            product: {
                product_id: this.productId,
                decreased_by: this.decreasedBy
            }
        }
    }
}

class ProductNotAvailableForSale extends Event {

    type = 'product_not_available_for_sale';

    /**
     *
     * @param productId
     */
    constructor(productId) {
        super()
        this.productId = productId;
    }

    getBody() {
        return {
            product: {
                product_id: this.productId
            }
        }
    }
}

module.exports = {
    ProductAvailableForSale,
    FlashSaleStarted,
    ProductPriceIncreased,
    ProductPriceDecreased,
    ProductNotAvailableForSale
}