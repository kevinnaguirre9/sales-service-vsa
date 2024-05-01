const nodemailer = require("nodemailer");
const MailerConfig = require("../mailer/mailer.config");

/**
 * this class is use for ease the config's instanciation by env's variables
 *
 * You'll use the property transport for interact with node mailer
 */
class Mailer {

    static #instance;

    constructor() {

        if (Mailer.#instance) {
            return Mailer.#instance;
        }

        Mailer.#instance = this;
    }

    static instance() {

        if (!Mailer.#instance) {

            Mailer.#instance = new Mailer();

            let auth = MailerConfig.auth[MailerConfig.default_auth];

            let mailer = MailerConfig.mailers[MailerConfig.default_mailer];

            Mailer.#instance.transporter = nodemailer.createTransport({
                ...mailer, auth: auth,
            });
        }

        return Mailer.#instance;
    }

    /**
     * send as facade for singleton
     *
     * @param payload
     * @returns {Promise<*>}
     */
    static async send(payload){

        return await Mailer.instance().transporter.sendMail(payload);
    }

}

module.exports = Mailer