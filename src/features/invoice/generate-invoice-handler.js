const Invoice = require("../../models/invoice/invoice");
const sequelize = require("../../infrastructure/database/db-connection");
const { OutboxMessageRepository } = require('../../infrastructure/message-bus/outbox-message-repository');


class GenerateInvoiceCommand {

    constructor(
        productsId,
        ammount
    ) {
        this.productsId = productsId;
        this.ammount = ammount;
    }

}


class GenerateInvoiceHandler {

    /**
     * @param {OutboxMessageRepository} outboxMessageRepository
     */
    constructor(outboxMessageRepository) {
        this.outbox = outboxMessageRepository;
    }

    /**
     * @param { GenerateInvoiceCommand } command
     * @returns {Promise<Invoice>}
     */
    async handle(command) {

        return await sequelize.transaction(async (t) => {

            const invoice = Invoice.generateInvoice(command.productsId, command.ammount);

            await invoice.save({transaction: t});

            await this.outbox.store(invoice.events, {transaction: t});

            return invoice;
        });
    }
}

module.exports = {
    GenerateInvoiceHandler,
    GenerateInvoiceCommand
}