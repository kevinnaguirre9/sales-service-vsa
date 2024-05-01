const {Event} = require('../common/messages');

class InvoiceGenerated extends Event {

    type = 'invoice_generated';

    constructor(Invoice) {
        super()
        this.invoice_uuid = Invoice.uuid;
    }

    getBody() {
        return {
            invoice: {
                invoice_uuid: this.invoice_uuid
            }
        }
    }
}

module.exports = {
    InvoiceGenerated,
}