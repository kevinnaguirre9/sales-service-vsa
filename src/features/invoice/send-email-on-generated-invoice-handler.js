const Invoice = require("../../models/invoice/invoice")
const Mailer = require("../../infrastructure/mailer/mailer");


class CommandSendEmailOnGeneratedInvoice {
    constructor(invoiceUuid) {
        this.invoiceUuid = invoiceUuid;
    }

}


class SendEmailOnGeneratedInvoiceHandler {

    constructor() {

    }

    async handle(commandSendEmailOnGeneratedInvoice){

        let invoice = await Invoice.findOne({
            where: {uuid: commandSendEmailOnGeneratedInvoice.invoiceUuid}
        });

        return await Mailer.send({
            from: '"example email  👻" <noreply@example.com>', // sender address
            to: "bar@example.com, baz@example.com", // list of receivers
            subject: `Hello generated invoice✔ ${invoice.uuid}`, // Subject line
            text: `Hello world generated invoice? ${invoice.uuid}`, // plain text body
            html: `<b>Hello world your invoice has a code: ${invoice.uuid}</b>`, // html body
        })
    }


}

module.exports = {
    SendEmailOnGeneratedInvoiceHandler,
    CommandSendEmailOnGeneratedInvoice
}