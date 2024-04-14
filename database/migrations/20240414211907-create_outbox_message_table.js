'use strict';

const { OutboxMessageStatus } = require('../../src/infrastructure/message-bus/outbox-message');


/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    await queryInterface.createTable('outbox_messages', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      message_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
      },
      type: {
        type: Sequelize.STRING,
        allowNull: false
      },
      headers: {
        type: Sequelize.JSON,
      },
      properties: {
        type: Sequelize.JSON,
        allowNull: false
      },
      body: {
        type: Sequelize.JSON,
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM(OutboxMessageStatus.PENDING, OutboxMessageStatus.SENT),
        allowNull: false,
        defaultValue: OutboxMessageStatus.PENDING
      },
      sent_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('outbox_messages');
  }
};