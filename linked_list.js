class Node {
  constructor(num, next = null) {
    this.num = num;
    this.next = next; // get connected to the next node
  }

  //num = value stored
  //next = address of next node
}

//pointing to nodes
let first = null;
let last = null;

function isEmpty() {
  return first === null && last === null;
  //no nodes
}

function insertAtEnd(num) {
  if (isEmpty()) {
    // new Node() -> creates a new obj
    //last points to new Node and first points to last because we only have one new Node now --> so first = last
    first = last = new Node(num);
  } else {
    // 4 -> 14 -> 18 -> 123
    //every Node Obj = { num: someValue, next: someOtherNodeOrNull }
    let node = new Node(num); // add a new teacher
    last.next = node; //last is pointing to a node. We access the next property of that node using .next and assign it to the new node
    last = node; //after accessing the next property we set the last pointer to the new node
  }
}

// function insertAtStart(){}
function insertAtStart(num) {
  if (isEmpty()) {
    first = last = new Node(num);
  } else {
    // 4 : next --> 14 : next --> 18 : next--> 123 : next.   first = 4, last = 123 (pointing, not index)
    const node = new Node(num);
    node.next = first;
    first = node;
  }
}

// function deleteAtEnd(){}
function deleteAtStart() {
  if (isEmpty()) {
    console.log("cant delete from empty linked list");
  }
  if (first == last) {
    return first === null && last === null;
  } else {
    // 4 : next --> 14 : next --> 18 : next--> 123 : next
    first = first.next; //JS assignment works right to left. --> first.next gets evaluated to 14. then we assign first to that.
    //now first is directly pointing to 14.
  }
}
// function deleteAtStart(){}
// 4:next ---> 14:next ----> 18:next
function deleteAtEnd() {
  if (isEmpty()) {
    console.log("linkedlist empty");
  }
  if (first == last) {
    first = last = null;
  } else {
    let p = first;
    while (p.next != last) {
      p = p.next;
    }

    p.next = null;
    last = p;
  }
}

// 4 -> 6 -> 12 -> 19
function deleteNum(num) {
  if (isEmpty()) {
    console.log("List is Empty");
  } else if (first === last) {
    first = last = null;
  } else if (first.num == num) {
    deleteAtStart();
  } else {
    let p = first;
    let prev = p;
    while (p && p.num != num) {
      prev = p; //i = 1 prev = 4, p = 14
      p = p.next;
    }
    prev.next = p.next;
  }
}

function print() {
  let p = first;
  while (p) {
    console.log(p.num);
    p = p.next;
  }
}

insertAtEnd(4);
insertAtEnd(14);
insertAtEnd(18);
insertAtEnd(123);
print();
