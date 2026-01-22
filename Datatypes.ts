//Every value that a variable holds has a particular datatype. String, number, boolean are the common datatypes used 
//extensively in any language.Typescript stores any number as floating point value though we don't see the decimal 
//points.


//1.Number datatype :--This datatype stores the numeric values

let valueName=12;

//const shows no datatype
const pi=3.14;
let pi_2=3.14;
console.log(valueName); //12

//check the datatype of the variable
console.log(typeof(pi));   //number
console.log(pi_2);         //3.14

//2.Strings:- This datatype stores the strings, which are the sequence of characters enclosed in quotes.

let str_1 = 'This is a string in single quotes';
let str_2 = "This is a string in double quotes";
let str_3 = `This is a multiline strings enclosed in backticks`;

const str_4 = `Template literals are to be written in backticks only, ${str_3}`;

console.log(str_1);
console.log(str_2);
console.log(str_3);
console.log(str_4);


//Backticks are preferred to write the multiline strings, or paragraphs.
//Template literals like ${str_1} always use backticks and not quotes.


//3.Boolean datatype:- It has 2 values, true or false

let isEligible = true;
let isEqual = false;
let known = false;
console.log(typeof(isEligible));        //boolean
console.log(isEqual);                   //false
console.log(known);                     //false
console.log(typeof(known));             //boolean

//"emptystring,0,null,undefined "always return the false value

console.log(Boolean(0));        //false
console.log(Boolean(100));      //true
console.log(Boolean(''));       //false
console.log(Boolean(' '));      //true
console.log(Boolean(null));     //false
console.log(Boolean("Hell0"));  //true

//The output of the comparison or relational operators is also the boolean value.

let isGreater = 10>70;
console.log(isGreater);         //false
