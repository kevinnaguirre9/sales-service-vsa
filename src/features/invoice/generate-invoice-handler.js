const Invoice = require("../../models/invoice/invoice")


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
     * @param { GenerateInvoiceCommand } command
     * @returns {Promise<void>}
     */
    async handle(command) {

        const invoice = Invoice.generateInvoice(command.productsId, command.ammount);

        await invoice.save();

        return invoice;

        //TODO: transactional outbox
        //TODO: save events here or add an HTTP middleware to save events from a kind of PendingEvents collection.
        // Product.events.forEach(Event => Event.save());
    }
}

module.exports = {
    GenerateInvoiceHandler,
    GenerateInvoiceCommand
}