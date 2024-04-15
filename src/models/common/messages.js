const { v4: uuidv4 } = require('uuid');

class Message {

    /**
     * @type {string}
     */
    type;

    constructor() {
        this.id = uuidv4();
        this.firedAt = new Date()
    }

    getId() {
        return this.id;
    }

    getType() {
        return this.type || this.constructor.name;
    }

    getFiredAt() {
        return this.firedAt;
    }

    /**
     * @returns {Object}
     */
    getBody() {
        throw new Error('Not implemented');
    }

    getProperties() {
        return {
            messageId: this.getId(),
            type: this.getType(),
            fired_at: this.getFiredAt(),
        }
    }

    getPayload() {
        return {
            uuid: this.getId(),
            fired_at: this.getFiredAt(),
            ...this.getBody()
        }
    }
}

class Event extends Message {}

class Command extends Message {}

module.exports = {
    Message,
    Event,
    Command
}