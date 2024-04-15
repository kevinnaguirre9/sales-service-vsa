const sequelize = require("../../../config/db-connection");
const { Model, DataTypes, Sequelize } = require("sequelize");
const DomainEvent = require('../../models/common/messages');

//@TODO see https://masstransit.io/documentation/patterns/transactional-outbox
class OutboxMessage extends Model {

    markAsSent() {
        this.status = OutboxMessageStatus.SENT;
        this.sentAt = new Date();
    }

    getBody() {
        return this.body;
    }
}

class OutboxMessageStatus {
    static PENDING = 'PENDING';
    static SENT = 'SENT';
}

OutboxMessage.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    messageId: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
    },
    type: {
        type: DataTypes.STRING,
        allowNull: false
    },
    headers: {
        type: DataTypes.JSON,
    },
    properties: {
        type: DataTypes.JSON,
        allowNull: false
    },
    body: {
        type: DataTypes.JSON,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM(OutboxMessageStatus.PENDING, OutboxMessageStatus.SENT),
        allowNull: false,
        defaultValue: OutboxMessageStatus.PENDING
    },
    sentAt: {
        type: DataTypes.DATE,
        allowNull: true
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    }
}, {
    sequelize,
    modelName: 'OutboxMessage',
    underscored: true,
    timestamps: false
});

module.exports = {
    OutboxMessage,
    OutboxMessageStatus
}