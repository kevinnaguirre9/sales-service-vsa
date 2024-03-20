class EventCollector {
    static #instance;

    //array of events of type Event
    /**
     * @type {Event[]}
     */
    #events = [];

    constructor() {
        if (EventCollector.#instance) {
            return EventCollector.#instance;
        }
        EventCollector.#instance = this;
    }

    static instance() {
        if (!EventCollector.#instance) {
            EventCollector.#instance = new EventCollector();
        }
        return EventCollector.#instance;
    }

    /**
     * @param {Event} event
     */
    static recordThat(event) {
        EventCollector.instance().#events.push(event);
    }

    flush() {
        EventCollector.instance().#events = [];
    }

    /**
     * @returns {Event[]}
     */
    getEvents() {
        return EventCollector.instance().#events;
    }

    shutdown() {
        EventCollector.#instance = null;
    }
}

module.exports = EventCollector;