// Q1. Write a JavaScript program to construct the     following pattern, using a nested for loop.
//       * 
//       * * 
//       * * *  
//       * * * *
//       * * * * *
for (let i = 0;i<5;i++){
    var str ="";
    for (let j = 10 ; j<=i+9;j++){
        var str =str+"*"
    }
    console.log(str);
    }

// Q2. Iterate through all numbers from 1 to 45. Print the following:

//    For multiples of 3 print “Fizz”
//    For multiples of 5 print “Buzz”
//    For multiples of 3 and 5 print “FizzBuzz”
for (let i =1; i<=45;i++){
    if (i%3===0){
        console.log(i,"Fizz");
        
    }
    if(i%5===0){
        console.log(i,"buzz");
        
    } 
    if(i%3===0 && i%5===0){
        console.log(i,"fizzbuzz");
        
    }
}
// Q3. Calculate the sum of all the numbers in the following array

var numbersArray = [1,13,22,123,49];
var sum = 0;
for (let i =0 ;i<numbersArray.length;i++){
    sum = sum + numbersArray[i]
}
console.log(sum);

// Q4.Get the sum of two arrays…actually the sum of all their elements.
// P.S. Each array includes only integer numbers. Output is a number too.

let arr_1 = [3, 5, 22, 5,  7,  2,  45, 75, 89, 21, 2]; 
let arr_2 = [9, 2, 42, 55, 71, 22, 4,  5,  90, 25, 26]; 
let sumarr1=0;
let sumarr2=0;
for (let i=0 ;i<arr_1.length;i++){
    sumarr1=sumarr1+arr_1[i]
}
for (let i=0 ;i<arr_2.length;i++){
    sumarr2=sumarr2+arr_2[i]
}

console.log( sumarr1+'+'+ sumarr2 +"=", sumarr1+sumarr2 );


// Q5.Using a for loop output the elements in reverse order

// let arr = [43, "what", 9, true, "cannot", false, "be", 3, true];
//   Example output: 
//   true 3.5  be  false cannot  true 9 what 43 OR each item   on a new line
let arr = [43, "what", 9, true, "cannot", false, "be", 3, true];

for (let i = arr.length - 1; i >= 0; i--) {
    console.log(arr[i]);
}
