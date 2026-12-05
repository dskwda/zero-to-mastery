/*
Build a Proofreading Tool

In this lab, you will build a proofreading tool that analyzes arrays of words for palindromes and repeated phrases.
A palindrome is a word that reads the same forwards and backwards. For example, "racecar" and "level" are palindromes, but "hello" is not.
A phrase is a sequence of consecutive words. For example, in ["the", "cat", "sat", "the", "cat"], the phrase "the cat" (a sequence of 2 words) appears at positions 0 and 3.
Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:
You should define a function named isPalindrome that takes a word string as its argument. It should return true if the word reads the same forwards and backwards (case-insensitive), and false otherwise.
You should define a function named findPalindromeBreaks that takes a words array as its argument. It should return an array of indices of words that are not palindromes. It should return an empty array if the input is empty.
You should define a function named findRepeatedPhrases that takes a words array and a phraseLength number as arguments. It should return an array of all start indices where a sequence of phraseLength consecutive words appears more than once in the array - including the index of the first occurrence. It should return an empty array if phraseLength is greater than or equal to the length of words. Overlapping sequences should also be counted.
You should define a function named analyzeTexts that takes a texts array and a phraseLength number as arguments. It should process each element of texts (each an array of words) and return an array of objects, each with repeatedPhrases and palindromeBreaks properties. It should return an empty array if texts is empty.

Tests:
1. isPalindrome should be a function.
2. isPalindrome should return true for a palindrome.
3. isPalindrome should return true regardless of case.
4. isPalindrome should return false for a non-palindrome.
5. findPalindromeBreaks should be a function.
6. findPalindromeBreaks should return an empty array for empty input.
7. findPalindromeBreaks should return the indices of non-palindromes.
8. findPalindromeBreaks should return an empty array when all words are palindromes.
9. findRepeatedPhrases should be a function.
10. findRepeatedPhrases should return an empty array when phraseLength is greater than or equal to the length of words.
11. findRepeatedPhrases should return an empty array when phraseLength is greater than the length of words.
12. findRepeatedPhrases should return all start indices where the phrase repeats, including the first occurrence.
13. findRepeatedPhrases should return all start indices for overlapping repeated phrases.
14. analyzeTexts should be a function.
15. analyzeTexts should return an empty array for empty input.
16. analyzeTexts result objects should have repeatedPhrases and palindromeBreaks properties.
17. analyzeTexts should correctly aggregate results for each text.
18. analyzeTexts should process multiple texts and return a result for each.
*/
