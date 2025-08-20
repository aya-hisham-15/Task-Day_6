// Event Emitter - will be shared across the application
const { EventEmitter } = require("events");

const eventBus = new EventEmitter();
module.exports = eventBus;


// Make single instance of Event Emitter


// export the event emitter to be used in the application
