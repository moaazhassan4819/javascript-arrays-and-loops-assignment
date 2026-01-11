// 1. Declare and initialize an empty multidimensional array. (Array of arrays)
let nullArr = [[], [], []];

// 2. Declare and initialize a multidimensional array representing the following matrix:
let multiArr = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 2]
];

// 3. Write a program to print numeric counting from 1 to 10.
for(let i=1; i<=10; i++){
    console.log(i);
}

// 4. Write a program to print multiplication table of any number using for loop. 
// Table number & length should be taken as an input from user.

let table = Number(prompt("Enter the table number:"));
let tableLength = Number(prompt("Enter the length of the table:"));

for(let i=1; i<=tableLength; i++){
    console.log(table + " x " + i + " = " + (table*i));
}

// 5. Write a program to print items of the following array using for loop:
// fruits = [“apple”, “banana”, “mango”, “orange”,“strawberry”]

let fruits = ["apple", "banana", "mango", "orange", "strawberry"]
for(let i=0; i < fruits.length; i++){
        console.log(fruits[i]);
}

// 6. Generate the following series in your browser. See example output.
// a. Counting: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15
// b. Reverse counting: 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
// c. Even: 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20
// d. Odd: 1, 3, 5, 7, 9, 11, 13, 15, 17, 19
// e. Series: 2k, 4k, 6k, 8k, 10k, 12k, 14k, 16k, 18k, 20k

// a. Counting
document.write("<b>Counting:</b> ");
for (let i = 1; i <= 15; i++) {
  document.write(i + ", ");
}
document.write("<br><br>");

// // b. Reverse Counting
document.write("<b>Reverse Counting:</b> ");
for(let i=10; i>=1; i--){
  document.write(i + ", ");
}
document.write("<br><br>");

// // c. Even
document.write("<b>Even:</b> ");
for(let i=0; i<=20; i++){
    if(i%2 === 0){
        document.write(i + ", ");
    }
}
document.write("<br><br>");

// // d. Odd
document.write("<b>Odd:</b> ");
for(let i=0; i < 20; i++){
    if(i%2 !== 0){
        document.write(i + ", ");
    }
}
document.write("<br><br>");

// // e. Series
document.write("<b>Series:</b> ");
for(let i=1; i <= 20; i++){
     if(i%2 === 0){
        document.write(i + "k, ");
    }
}
document.write("<br><br>");

// 7. You have an array
// A = [“cake”, “apple pie”, “cookie”, “chips”, “patties”]
// Write a program to enable “search by user input” in an array.
// After searching, prompt the user whether the given item is found in the list or not. 

let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase();

let search = false;
let index = -1;

for(let i=0; i < A.length; i++){
    if(userInput === A[i]){
        search = true;
        index = i;
        break;
    }
}

if(search){
    alert(userInput + " is available at index  " + index + " in our bakery.");
}else {
  alert("We are sorry. " + userInput + " is not available in our bakery.");
}

// 8. Write a program to identify the largest number in the given array.
// A = [24, 53, 78, 91, 12].

let arr = [24, 53, 78, 91, 12];
let largest = arr[0];

for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
        largest = arr[i];
    }
}
console.log("Array itme: 24, 53, 78, 91, 12");
console.log("The largest number is: " + largest);

// 9. Write a program to identify the smallest number in the given array.
// A = [24, 53, 78, 91, 12]

let array = [24, 53, 78, 91, 12]
let smallest = array[0];

for (let i = 1; i < array.length; i++) {
    if (array[i] < smallest) {
        smallest = array[i];
    }
}
console.log("Array itme: 24, 53, 78, 91, 12");
console.log("The Smallest number is: " + smallest);

// 10. Write a program to print multiples of 5 ranging 1 to 100.
let number = 5;
for(let i = 1; i <= 20; i++){
    document.write((number*i) + ", ")
}
