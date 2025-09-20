class Node {
  constructor(num, next = null, prev = null) {
    (this.num = num), (this.next = next), (this.prev = prev);
  }
}

var first = null;
var last = null;

function isEmpty() {
  return first === null && last === null;
}

//  4 <-> 6
function insertAtEnd(num) {
  if (isEmpty()) {
    first = last = new Node(num);
  } else {
    const node = new Node(num);
    last.next = node;
    node.prev = last;
    last = node;
  }
}
// 6 <-> 4
function insertAtStart(num) {
  if (isEmpty()) {
    first = last = new Node(num);
  } else {
    const node = new Node(num);
    node.next = first;
    first.prev = node;
    first = node;
  }
}

//deleteatstart
//deleteatend
//deleteNum

//6 <--> 4 <--> 8 <--> 9
function deleteAtStart() {
  if (isEmpty()) {
    console.log("Cannot delete from empty");
  }
  if (first === last) {
    first = last = null;
  } else {
    first = first.next;
    first.prev = null;
  }
}

//6 <--> 4 <--> 8 <--> 9
function deleteAtEnd() {
  if (isEmpty()) {
    console.log("Cannot delete from empty");
  }
  if (first === last) {
    first = last = null;
  } else {
    last = last.prev;
    last.next = null;
  }
}

//6 <--> 4 <--> 8 <--> 9
function deleteNum(num) {
  if (isEmpty()) {
    console.log("Cannot delete from empty");
    return false;
  }
  if (first === last) {
    first = last = null;
  } else if (first.num === num) {
    deleteAtStart();
  } else {
    let p = first; //points to head node
    while (p && p.num !== num) {
      p = p.next;
    }
    p.prev.next = p.next;
    p.next.prev = p.prev;
  }
}

function deleteNum(num) {
  if (isEmpty()) {
    console.log("Cannot delete from empty");
    return false;
  }
  if (first === last) {
    first = last = null;
  } else if (first.num === num) {
    deleteAtStart();
  } else if (last.num === num) {
    deleteAtEnd();
  } else {
    let p = first; //points to head node
    while (p && p.num !== num) {
      p = p.next;
    }

    p.prev.next = p.next;
    p.next.prev = p.prev;
  }
}

function print() {
  if (isEmpty()) {
    console.log("List is Empty");
  } else {
    let p = first;
    while (p) {
      console.log(p.num);
      p = p.next;
    }
  }
}

print();
insertAtEnd(4);
insertAtEnd(14);
insertAtEnd(6);
insertAtStart(9);
insertAtStart(96);
deleteNum(6);
print();

console.log(first);
