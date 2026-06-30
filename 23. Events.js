class Events {
  constructor() {
    this.events = {};
  }

  // register an event handler
  on(eventName, callback) {
    if (this.events[eventName]) {
      this.events[eventName].push(callback);
    } else {
      this.events[eventName] = [callback];
    }
  }

  // trigger all callbacks associated with a given event
  trigger(eventName) {
    if (this.events[eventName]) {
      for (let callback of this.events[eventName]) {
        callback();
      }
    }
  }

  // remove all event handlers associated with a given event
  off(eventName) {
    delete this.events[eventName];
  }
}
