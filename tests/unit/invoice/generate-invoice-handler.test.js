const {GenerateInvoiceHandler, GenerateInvoiceCommand} = require("../../../src/features/invoice/generate-invoice-handler")
const Invoice = require("../../../src/models/invoice/invoice")
const { v4: uuidv4 } = require('uuid');
const sequelize = require("../../../src/infrastructure/database/db-connection");

describe('Generate invoice handler test', () => {

    afterEach(async () => {
        await sequelize.truncate({ cascade: true });
    });

    /**
     * happy path suite
     */

    it('generate invoice handler test happy path', async () => {

        const randomUUID = uuidv4();

        const generateInvoiceCommand = new GenerateInvoiceCommand(
            [randomUUID], "500"
        );

        const generateInvoiceHandler = new GenerateInvoiceHandler()

        const invoice = await generateInvoiceHandler.handle(generateInvoiceCommand);


        expect(invoice).toBeInstanceOf(Invoice);
        expect(invoice.productsId).not.toBeNull();



    });

});