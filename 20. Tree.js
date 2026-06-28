class Node {
  constructor(data) {
    this.data = data;
    this.children = [];
  }

  add(data) {
    this.children.push(new Node(data));
  }

  remove(data) {
    this.children = this.children.filter((node) => node.data !== data);
  }
}

class Tree {
  constructor() {
    this.root = null;
  }

  breadthFirstTraverse(fn) {
    const array = [this.root];

    while (array.length) {
      const node = array.shift();
      array.push(...node.children);
      fn(node);
    }
  }

  depthFirstTraverse(fn) {
    const array = [this.root];

    while (array.length) {
      const node = array.shift();
      array.unshift(...node.children);
      fn(node);
    }
  }
}
