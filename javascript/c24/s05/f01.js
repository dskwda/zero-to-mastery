/*
Implement a Queue

In this lab, you will implement a queue data structure using functions. A queue is a First-In-First-Out (FIFO) data structure where elements are added to the back of the queue and removed from the front.
Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:
You should have an initQueue function that returns an object with a collection property set to an empty array.
You should have an enqueue function that adds an element to the back of the queue.
You should have a dequeue function that removes and returns the front element of the queue, or undefined if there isn't one.
You should have a front function that returns the front element of the queue without removing it, or undefined if there isn't one.
You should have a size function that returns the number of elements in the queue.
You should have an isEmpty function that returns true if the queue is empty and false otherwise.
Note: The tests for dequeue, front, size, and isEmpty use the enqueue function to add elements to the queue, so it is best to implement enqueue first. The final test checks that all of your functions work together.

Tests:
1. You should have an enqueue function.
2. The enqueue function should add an element to the back of the queue.
3. You should have a dequeue function.
4. The dequeue function should remove and return the front element of the queue.
5. dequeue should return undefined when called on an empty queue.
6. enqueue should continue to add elements to the back of the queue after elements are removed from the front.
7. Different queue instances should not share state.
8. You should have a front function.
9. The front function should return the front element of the queue without removing it.
10. The front function should return undefined when called on an empty queue.
11. You should have a size function.
12. The size function should return the correct number of elements in the queue.
13. You should have an isEmpty function.
14. The isEmpty function should return true for an empty queue.
15. The isEmpty function should return false for a non-empty queue.
16. The isEmpty function should return true after all elements are removed from the queue.
17. All of your queue functions should work together.
*/

function initQueue() {
  return {
    collection: []
  };
}

function print(queue) {
  console.log(queue.collection);
}

function enqueue(queue, element) {
  
}

function dequeue(queue) {
  
}

function front(queue) {
  
}

function size(queue) {
  
}

function isEmpty(queue) {
  
}
