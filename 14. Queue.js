class Queue {
  constructor() {
    this.data = [];
  }

  add(item) {
    this.data.unshift(item);
  }

  remove() {
    return this.data.pop();
  }

  peek() {
    return this.data[this.data.length - 1];
  }
}

function weave(source1, source2) {
  const q = new Queue();

  while (source1.peek() || source2.peek()) {
    if (source1.peek()) {
      q.add(source1.remove());
    }
    if (source2.peek()) {
      q.add(source2.remove());
    }
  }
  return q;
}
