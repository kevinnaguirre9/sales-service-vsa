const Invoice = require("../../../src/models/invoice/invoice")

describe('Invoice model test', () => {

    /**
     * happy path suite
     */

    it('generate issue happy patch', () => {

        const InvoiceObject = Invoice.generateInvoice();

        expect(InvoiceObject).toBeInstanceOf(Invoice);
        expect(InvoiceObject.productsId).not.toBeNull();

    });

});