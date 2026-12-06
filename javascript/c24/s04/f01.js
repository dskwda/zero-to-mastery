/*
Implement a Stack

In this lab, you will implement a stack data structure using functions. A stack is a Last-In-First-Out (LIFO) data structure where elements are added and removed from the top.
Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:
You should have an initStack function that returns an object with a collection property set to an empty array. The last element of collection represents the top of the stack.
You should have a push function that takes a stack object and an element as arguments, and adds the element to the top of the stack by placing it at the end of the stack's collection.
You should have a pop function that takes a stack object as its argument, and removes and returns the top element of the stack, or undefined if there isn't one.
You should have a peek function that takes a stack object as its argument, and returns the top element of the stack without removing it, or undefined if there isn't one.
You should have an isEmpty function that takes a stack object as its argument, and returns true if the stack contains no elements, and false otherwise.
You should have a clear function that takes a stack object as its argument, and removes all elements from the stack's collection.
Note: Most tests depend on the initStack and push functions. Implement them first, as tests for pop, peek, isEmpty, and clear require adding elements to the stack.

Tests:
1. You should have a push function.
2. The push function should add an element to the top of the stack.
3. You should have a pop function.
4. The pop function should remove and return the top element of the stack.
5. The pop function should return undefined if the stack is empty.
6. The pop function should return falsy values correctly.
7. You should have a peek function.
8. The peek function should return the top element of the stack without removing it.
9. The peek function should return undefined if the stack is empty.
10. The peek function should return falsy values correctly.
11. You should have an isEmpty function.
12. The isEmpty function should return true for an empty stack.
13. The isEmpty function should return false for a non-empty stack.
14. The isEmpty function should return false when the top element is falsy.
15. You should have a clear function.
16. The clear function should remove all elements from the stack.
*/
