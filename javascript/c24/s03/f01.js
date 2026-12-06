/*
Implement Linked List Operations

In this lab, you will implement additional operations for a linked list data structure, building on the basic functionality of adding and removing nodes.
Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:
You should have a contains function that accepts a linked list and an element. It should return true if the specified element exists in the linked list, and false otherwise.
You should have a getAt function that accepts a linked list and an index. It should return the element at the given index in the linked list. If the index is out of bounds, it should return undefined.
You should have a insertAt function that accepts a linked list, an index, and an element. It should insert the given element at the specified position in the linked list. If the index is out of bounds, it should not modify the list.
You should have a removeAt function that accepts a linked list and an index. It should remove the node at the given index in the linked list. If the index is out of bounds, it should not modify the list.
You should have a clear function that accepts a linked list. It should remove all elements from the linked list, effectively resetting it to an empty state.
Note: Some later tests rely on earlier methods. For example, if getAt is not implemented correctly, tests for functions like insertAt and removeAt may fail even when those functions are close to correct.

Tests:
1. initList should return an object with head set to null and length set to 0.
2. add should increase the list length by one.
3. remove should decrease the list length by one.
4. You should have a contains function.
5. contains should return true if the element exists in the list.
6. contains should return false if the element does not exist in the list.
7. contains should return false for an empty list.
8. You should have a getAt function.
9. getAt should return the element at a given index.
10. getAt should return undefined for invalid indices.
11. getAt should return undefined for an empty list.
12. You should have an insertAt function.
13. insertAt should insert an element at the beginning of the list.
14. insertAt should insert an element at the middle of the list.
15. insertAt should insert an element at the end of the list.
16. insertAt should insert into an empty list at index 0.
17. insertAt should not modify the list for invalid indices.
18. You should have a removeAt function.
19. removeAt should remove the element at a specified index.
20. removeAt should remove the first element correctly.
21. removeAt should remove the last element correctly.
22. removeAt should reset the list when removing the only element.
23. removeAt should not modify the list for invalid indices.
24. You should have a clear function.
25. clear should remove all elements from the list.
26. clear should allow the list to be reused.
*/

function initList() {
  return {
    head: null,
    length: 0
  };
}

function isEmpty(list) {
  return list.length === 0;
}

function add(list, element) {
  const node = { element, next: null };
  if (isEmpty(list)) {
    list.head = node;
  } else {
    let current = list.head;
    while (current.next !== null) {
      current = current.next;
    }
    current.next = node;
  }
  list.length++;
}

function remove(list, element) {
  let previous = null;
  let current = list.head;
  while (current !== null && current.element !== element) {
    previous = current;
    current = current.next;
  }
  if (current === null) return;
  if (previous !== null) {
    previous.next = current.next;
  } else {
    list.head = current.next;
  }
  list.length--;
}

function contains(list, element) {
  
}

function getAt(list, index) {
 
}

function insertAt(list, index, element) {
  
}

function removeAt(list, index) {
 
}

function clear(list) {

}
