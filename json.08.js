// 2694. Event Emitter

let actions = ["EventEmitter", "subscribe", "emit", "unsubscribe", "emit"]

class EventEmitter {
    constructor() {
        this.events = new Map();
    }

    subscribe(eventName, callback) {
        if (!this.events.has(eventName)) {
            this.events.set(eventName, new Set());
        }

        const callbacks = this.events.get(eventName);
        callbacks.add(callback);

        return {
            unsubscribe: () => {
                callbacks.delete(callback);

                if (callbacks.size === 0) {
                    this.events.delete(eventName);
                }
            }
        };
    }

    emit(eventName, args = []) {
        if (!this.events.has(eventName)) {
            return [];
        }

        const callbacks = this.events.get(eventName);

        return [...callbacks].map(callback => callback(...args));
    }
}
