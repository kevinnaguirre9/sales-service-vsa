const {CommandSendEmailOnGeneratedInvoice} = require("../../../src/features/invoice/send-email-on-generated-invoice-handler")
const Invoice = require("../../../src/models/invoice/invoice");
const { v4: uuidv4 } = require('uuid');
const sequelize = require("../../../src/infrastructure/database/db-connection");
const container = require("../../../src/infrastructure/providers/app-service-provider");
const InvoiceFactory = require("../../../src/infrastructure/database/factories/invoice-factory")

describe('Generate invoice handler test', () => {

    afterEach(async () => {
        await sequelize.truncate({ cascade: true });
    });

    /**
     * happy path suite
     */

    it('send email on generated invoice test happy path', async () => {

        let invoiceData = InvoiceFactory.build();

        let invoice = await Invoice.create(invoiceData);

        const commandSendEmailOnGeneratedInvoice = new CommandSendEmailOnGeneratedInvoice(
            invoice.uuid
        );

        const sendEmailOnGeneratedInvoiceHandler = container.resolve("sendEmailOnGeneratedInvoiceHandler");

        const SendinvoiceEmail = await sendEmailOnGeneratedInvoiceHandler.handle(commandSendEmailOnGeneratedInvoice);

        expect(SendinvoiceEmail).not.toBeNull();

    });

});