

import multiply, { add, subtract } from './mathModule.js';
import { toUpperCase, toLowerCase } from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';
import { addAndLogUpper } from './mathModule.js';
 
console.log('Multiply: ', multiply(4, 5)); 
 

console.log('Add: ', add(5, 3));  
console.log('Uppercase: ', toUpperCase('hello'));  
console.log('Lowercase: ', toLowerCase('WELCOME'));  

console.log('Max: ', findMax([1, 2, 3, 4, 5])); 
console.log('Reversed: ', reverseArray([1, 2, 3]));  

addAndLogUpper(10, 20); 

const max = findMax([3, 2, 9, 1, 4]);
const multiple = multiply(max, 8);

console.log(toUpperCase(multiple.toString()));
