/*
Build a Leap Year Calculator

A leap year is a year that is divisible by 4, except for years that are divisible by 100 and not divisible by 400. For example, 2000 is a leap year, but 1900 is not. Also, a leap year has an extra day in February, which is the 29th day of the month.
Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:
Define a function called isLeapYear that takes a number as an argument.
Outside the function, declare a variable year that stores the value of the year you want to check.
Inside the function, use an if/ else statement or a ternary operator to check if the year is a leap year.
To check if the year is a leap year, fulfill the following conditions:
If the year is divisible by 4, then it is a leap year.
Unless the year is also divisible by 100, then it is not a leap year.
Unless the year is also divisible by 400, then it is a leap year.
If the year is a leap year, return [year] is a leap year.. Otherwise, return [year] is not a leap year.. You will replace [year] with the parameter defined in the isLeapYear function.
You should declare a variable named result and assign it the value returned by calling the isLeapYear function with year as the argument.
You should output the result variable to the console using console.log().

Tests:
1. You should define a function named isLeapYear.
2. The isLeapYear function should have one parameter.
3. You should declare a variable year and assign it a value to check if it is a leap year.
4. The year variable shouldn't be empty.
5. With 2024 as the value of the year variable, the result should be 2024 is a leap year.
6. With 2000 as the value of the year variable, the result should be 2000 is a leap year.
7. With 1900 as the value of the year variable, the result should be 1900 is not a leap year.
8. With 1901 as the value of the year variable, the result should be 1901 is not a leap year.
9. You should call the isLeapYear function and pass year as a parameter.
10. You should declare a result variable.
11. You should declare a variable named result and assign it the value returned by calling isLeapYear with year.
12. You should output the result to the console using console.log().
*/
