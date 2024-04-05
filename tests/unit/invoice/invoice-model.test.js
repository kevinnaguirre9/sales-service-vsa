const Invoice = require("../../../src/models/invoice/invoice")
const EventCollector = require("../../../src/models/common/events-collector")
const InvoiceEvents = require("../../../src/models/invoice/invoice-events")

describe('Invoice model test', () => {

    /**
     * happy path suite
     */

    it('generate issue happy patch', () => {

        const InvoiceObject = Invoice.generateInvoice();

        const eventCollector = EventCollector.instance()

        expect(InvoiceObject).toBeInstanceOf(Invoice);
        expect(InvoiceObject.productsId).not.toBeNull();

        //scenario to event Generate invoice
        expect(eventCollector.getEvents()).toEqual(expect.arrayContaining([expect.any(InvoiceEvents.InvoiceGenerated)]))
    });

});