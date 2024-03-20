
//Could be also a Sequalize model
class Event {

    type = 'event';

    constructor() {
        //see https://www.npmjs.com/package/uuid
        this.id = "f23abf3b-0f0e-4f3d-8f3d-6c4e3e3e3e3e";
        this.fired_at = new Date().toISOString();
    }

    getId() {
        return this.id;
    }

    getType() {
        return this.type;
    }

    getFiredAt() {
        return this.fired_at;
    }

    /**
     * @returns {Object}
     */
    getBody() {
        throw new Error('Not implemented');
    }

    getPayload() {
        return {
            id: this.getId(),
            type: this.getType(),
            fired_at: this.getFiredAt(),
            ...this.getBody()
        }
    }
}

module.exports = Event;