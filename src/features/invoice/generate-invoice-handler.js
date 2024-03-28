class GenerateInvoiceHandler {

    /**
     * @param { StartSellingProductCommand } command
     * @returns {Promise<void>}
     */
    async handle(command) {

        const product = ProductModel.startSelling(command.productId, command.price);

        await product.save();

        //TODO: transactional outbox
        //TODO: save events here or add an HTTP middleware to save events from a kind of PendingEvents collection.
        // Product.events.forEach(Event => Event.save());
    }
}