const Mailer = require("../../src/infrastructure/mailer/mailer");
const Invoice = require("../../src/models/invoice/invoice");

describe('Mailer test suite', () => {

    /**
     * happy path suite
     */
    it('instanciate mailer happy path', async () => {

        let mailer = Mailer.instance();

        expect(mailer).toBeInstanceOf(Mailer);

        expect(mailer.transporter).not.toBeUndefined();

        let info = await Mailer.send({
            from: '"Maddison Foo Koch 👻" <maddison53@ethereal.email>', // sender address
            to: "bar@example.com, baz@example.com", // list of receivers
            subject: "Hello ✔", // Subject line
            text: "Hello world?", // plain text body
            html: "<b>Hello world?</b>", // html body
        });

        expect(info).not.toBeNull();

    });

});