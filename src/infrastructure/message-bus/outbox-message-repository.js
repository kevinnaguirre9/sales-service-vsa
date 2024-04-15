const sequelize = require("../../../config/db-connection");
const { Message } = require('../../models/common/messages');
const { OutboxMessage, OutboxMessageStatus } = require('./outbox-message');

class OutboxMessageRepository {

    /**
     * @param {Message[]} messages
     * @param options
     * @returns {Promise<void>}
     */
    async store(messages, options) {
        const { transaction } = options;

        const outboxMessages = messages.map((message) => {
            return {
                messageId: message.getId(),
                type: message.getType(),
                properties: message.getProperties(),
                body: message.getPayload(),
            }
        });

        await OutboxMessage.bulkCreate(
            outboxMessages,
            {transaction: transaction}
        );
    }

    /**
     * @param {number} limit
     * @returns {Promise<OutboxMessage[]>}
     */
    async getUnsentMessages(limit = 10) {
        return await OutboxMessage.findAll({
            where: {
                status: OutboxMessageStatus.PENDING
            },
            order: [
                ['id', 'ASC']
            ],
            limit: limit
        });
    }
}

module.exports = OutboxMessageRepository;