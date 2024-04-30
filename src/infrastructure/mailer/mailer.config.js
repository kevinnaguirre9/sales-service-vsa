require("dotenv").config();

/**
 * You'll must add the necesary configuration to other implementations
 *
 */
module.exports = {
    default_mailer: process.env.MAIL_MAILER || 'smtp',
    default_auth: process.env.MAIL_AUTH || 'login',

    mailers: {
        smtp: {
            host: process.env.MAIL_HOST || 'smtp.mailtrap.io',
            port: process.env.MAIL_PORT || 2525
        },
    },

    auth: {
        login: {
            user: process.env.MAIL_USERNAME || 'user',
            pass: process.env.MAIL_PASSWORD || 'pass'
        },
        oauth2_three_legged: {
            type: 'OAuth2',
            user: process.env.MAIL_USERNAME || 'user',
            clientId: process.env.MAIL_CLIENT_ID || 'client_id',
            clientSecret: process.env.MAIL_CLIENT_SECRET || 'client_secret',
            refreshToken: process.env.MAIL_REFRESH_TOKEN || 'refresh_token',
            accessToken: process.env.MAIL_ACCESS_TOKEN || 'access_token',
            expires: process.env.MAIL_EXPIRES || 3600,
            accessUrl: process.env.MAIL_ACCESS_URL || '',
        },
        oauth2_two_legged: {
            type: 'OAuth2',
            user: process.env.MAIL_USERNAME || 'user', //user email address you want to send mail as (required)
            serviceClient: process.env.MAIL_SERVICE_CLIENT || 'service_client', //service client id (required), you can find it from the “client_id” field in the service key file
            privateKey: process.env.MAIL_PRIVATE_KEY || 'private', //is the private key contents, you can find it from the “private_key” field in the service key file
        }
    }
};
