const sequelize = require("../../infrastructure/database/db-connection");
const { Model, DataTypes, Sequelize } = require("sequelize");
const { v4: uuidv4 } = require('uuid');

const EventCollector = require('../common/events-collector');
const {
    InvoiceGenerated,
} = require('./invoice-events');

class Invoice extends Model {

    events = [];

    static generateInvoice(
        productsId,
        ammount
    ){

        const invoice = Invoice.build({
            productsId: productsId,
            ammount: ammount,
            uuid : uuidv4()
        });

        // invoice.events.push();
        EventCollector.recordThat(new InvoiceGenerated(invoice));

        return invoice;
    }

    
}

/**
 * The Product model on the Sales context is just composed
 * by the productId, price and forSale fields.
 * All product details reside in the
 * Product Catalog context.
 */
Invoice.init({
    uuid: {
        type: DataTypes.UUID,
        allowNull: false
    },
    productsId: {
        type: DataTypes.JSON,
        allowNull: false
    },
    ammount: {
        type: DataTypes.DECIMAL,
        allowNull: false
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    }
}, {
    sequelize,
    underscored: true,
    timestamps: false,
    modelName: 'Invoice',
});

module.exports = Invoice;