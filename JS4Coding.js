/*
  JS4 Coding Project
  Veronica Cattivera
*/

/*-------------------------------------------------------*/

console.log(`---------------Question 1.--\n`);


//1.	Create an array called ages that contains the following values: 3, 9, 23, 64, 2, 8, 28, 93.
let ages=[3, 9, 23, 64, 2, 8, 28, 93]; //creating the array

//   1.	Programmatically subtract the value of the first element in the array from the value in the 
//      last element of the array.
//   	     Do not use numbers to reference the last element, find it programmatically.
//   	     ages[7] - ages[0] is not allowed!
console.log(`Last element minus first element ${ages[ages.length-1] - ages[0]}`); //Output: 90

//    2. Add a new age to your array and repeat the step above to ensure it is dynamic. 
//        (works for arrays of different lengths).
ages.push(49);
console.log(`Last element minus first element ${ages[ages.length-1] - ages[0]}`); //Output: 46

//    3. Use a loop to iterate through the array and calculate the average age.

let agesSum = 0;
    for(var i=0; i<ages.length;i++){
        agesSum = agesSum + ages[i];
    }
    console.log(`The average of all the ages is ${agesSum/ages.length}`)//Output: 31



console.log(`-------------Question 2.--\n`);
//   2.	Create an array called names that contains the following values: 'Sam', 'Tommy', 'Tim', 
//      'Sally', 'Buck', 'Bob'.
let names=["Sam", "Tommy", "Tim", "Sally", "Buck", "Bob"]; //creating the array

//      1. Use a loop to iterate through the array and calculate the average number of letters 
//         per name.
let lettersSum = 0;
    for(var i=0; i<names.length;i++){
        lettersSum = lettersSum + names[i].length;
    }
    console.log(`Average name lenghts is ${lettersSum/names.length}`); //Output:3.8333333

//      2. Use a loop to iterate through the array again and concatenate all the names together,    
//         separated by spaces.
let concatNames = "";
    for (var i=0; i<names.length; i++){
        concatNames = concatNames + " " + names[i];
    }
    console.log(concatNames); //ouput: Sam Tommy Tim Sally Buck Bob


console.log(`--------------Question 3.--\n`);
//   3.	How do you access the last element of any array?
//      We access the last element by using [.lenght -1]

console.log(`Last element of names array is: ${names[names.length-1]}`); //Output: Bob


console.log(`-------------Question 4.--\n`);
//  4.	How do you access the first element of any array?
//      We access the first elemente by using index[0]
console.log(`First element of names array is: ${names[0]}`); //Output: Sam

console.log(`-------------Question 5.--\n`);
//  5.	Create a new array called nameLengths. Write a loop to iterate over the previously created 
//      names array and add the length of each name to the nameLengths array.
//      For example:
//      let names = ["Kelly", "Sam", "Kate"];    // starting with this array
//      let nameLengths = [5, 3, 4];             // create a new array

let nameLengths = [];
    for (var i=0; i<names.length; i++){
        nameLengths.push(names[i].length);  
    }
console.log(`This is the names array ${names}`);
console.log(`This is the nameLengths array ${nameLengths}`);



console.log(`-------------Question 6.--\n`);
//  6.	Write a loop to iterate over the nameLengths array and calculate the sum of all the elements in 
//      the array.
let nameLengthsSum = 0;
    for (var i=0; i<nameLengths.length; i++){
        nameLengthsSum = nameLengthsSum + nameLengths[i];
    }
console.log(`The sum of the all the name lengths is: ${nameLengthsSum}`)

console.log(`-----------Question 7.--\n`);
//  7.	Write a function that takes two parameters, word and n, as arguments and returns the word 
//      concatenated to itself n number of times. (i.e. if I pass in 'Hello' and 3, I would expect 
//      the function to return 'HelloHelloHello').
function concatWords(word,n){
    let concatWord="";
    for(var i=0; i<n; i++){
        concatWord += word + " ";
    }
console.log(concatWord)
}
concatWords("Vero",5);

console.log(`-------------Question 8.--\n`);
//  8.	Write a function that takes two parameters, firstName and lastName, and returns a full name. 
//      The full name should be the first and the last name separated by a space.

function fullName(firstName, lastName){
    console.log(`The full name is ${firstName} ${lastName}`)
}
fullName("Veronica", "Cattivera")

console.log(`-------------Question 9.--\n`);
//  9.	Write a function that takes an array of numbers and returns true if the sum of all the numbers 
//      in the array is greater than 100.

let numbers1=[100,120,130];
let numbers2=[1,2,3,4,5,6,7];
let total =0;
function isGreaterThan100(numbers){
    for(var i=0; i<numbers.length; i++){
       total += numbers[i];   
    }
    if (total>100){
        console.log(`The total number was: ${total}, so we return: True`);
        return true
    }
    else {
        console.log(`The total number was: ${total}, so we return: False`);
        return false
    }
}

isGreaterThan100(numbers1)


console.log(`------------Question 10.--\n`);
//  10.	Write a function that takes an array of numbers and returns the average of all the elements in the 
//      array.
let numberArray=[50,20,60,10];
total=0;
let average = 0;

function arrayElementsAverage(array){
    for (var i=0; i<array.length; i++){
        total+= array[i];
    }
    console.log(`The average is: ${average = total/array.length}`)
    return average;
}
arrayElementsAverage(numberArray)

console.log(`-----------Question 11.--\n`);
//  11.	Write a function that takes two arrays of numbers and returns true if the average of the elements 
//      in the first array is greater than the average of the elements in the second array.
let array1 = [1,2,3,7,9,2,0,9];
let array2 = [5,89,10,59];
let totalA = 0;
let totalB = 0;
let averageA = 0;
let averageB = 0;
function isGreaterTheAverage(arrayA,arrayB){
    for (var i=0; i<arrayA.length; i++){
        totalA+= arrayA[i];
    }
    for (var i=0; i<arrayB.length; i++){
        totalB+= arrayB[i];
    }
    averageA=totalA/arrayA.length;
    averageB=totalB/arrayB.length;
    if (averageA>averageB){
        console.log(`True, the average of the first array: ${averageA} is greater than, ${averageB} `);
        return true;
    }
    else{
       console.log(`False, the average of the second array: ${averageB} is greater than, ${averageA}`);
       return false;
    }
}

isGreaterTheAverage(array2,array1)


console.log(`-------------Question 12.--\n`);
//12.	Write a function called willBuyDrink that takes a boolean isHotOutside, and a number moneyInPocket,
//       and returns true if it is hot outside and if moneyInPocket is greater than 10.50.
function willBuyDrink(isHotOutside,moneyInPocket){
    if (isHotOutside && (moneyInPocket> 10.50)){
        console.log(`It is hot outside and the money I have is ${moneyInPocket}, return True`)
        return true
    }
    else{
       console.log(`Everything else, return False`)
        return false
    }
}
willBuyDrink(false, 10.51)


console.log(`-------------Question 13.--\n`);
//  13.	Create a function of your own that solves a problem. In comments, write what the function does and 
//      why you created it.
//      I am writing a function to clean all the special characters form a string using the replace method.
let stringToClean = "VeroCattivera!123@#$%";

function removeSpecialChars(string){
    return string.replace(/\W/g, '');
}

let cleanedString = removeSpecialChars(stringToClean);

console.log(cleanedString); // Output: VeroCattivera123
