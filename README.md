# Section 5 – Refactoring Code Smells in Practice

Identifying code smells:

- duplicate code (click event handlers for increment, decrement, and reset) are the same
- mysterious name (the variables use single-letter or cryptic names)
- long function (setup() does UI creation, element lookup, validation, event binding in one)

Refactoring

- Extract function for duplicate code and long method: splitting into smaller functions
- Renaming variables for mysterious name
