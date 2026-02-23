### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Answer: getElementsById mean select one elements by unique id, and getElementsByClassName mean select all elements by given class name.
        querySelector mean select first element, and querySelectorAll mean select all matching elements.

### 2. How do you create and insert a new element into the DOM?
Answer: To create and insert a new element into the DOM first make a new element, then add attributes on it and then Insert into the DOM by using appendchild etc.

### 3. What is Event Bubbling? And how does it work?
Answer: When click on a child element, the event goes up step by step to its parent, then grandparent, and so on until the document.

### 4. What is Event Delegation in JavaScript? Why is it useful?
Answer: Event Delegation means putting one event listener on a parent element instead of many on each child. When a child is clicked, the event bubbles up to the parent, and the parent's listener checks event.target to know which child was clicked.

### 5. What is the difference between preventDefault() and stopPropagation() methods?
Answer: preventDefault() block the browser’s default behavior, and stopPropagation() block the event from traveling upward to parents.