/****************************************
 * ERROR HANDLING :-
 * **************************************/
//An error is  a problem that stops a program from running properly.
//syntax:

try{
    //code that may rise errors,throws error
}
catch(error){
    //handle the error
}
finally{
    //executed invariably
}


/*In typescript, error handling is made possible with the 4 keywords,try,throw,catch and finally.

    try :- try block is the  block of code where we write statements that may generate runtime errors.

           "Risky code is written inside try block" */

try{
    let a =10;
    let b=0;
    console.log(a/b);
}
//if error happens then the program jumps to catch block.

//catch:-
/*  catch block is used to handle errors that occur inside the try block..
catch block receives and handles the error safely. */

catch(error:any){
    console.log(error.message)
}

//finally:-
/* Finally block is a block of code that always executes, whether an error occurs or not ...
Irrespective of the error , the finally block always runs. */ 

finally{
    console.log("Division completed")

}

//throw:-
/*   throw keyword is used to manually create and raise an error.
     we create our own error message to display rather than allowing the message to be shown  */


/*
try{
throw new Error('Oops ! Error occured');
}
*/
//Divide by zero program:-

function divide(a:number,b:number){
    try{
        if(b === 0){
            throw new Error("Cannot perform division");
        }
        let result=a/b;
        console.log("Result is :" + result);
    }
    catch(error:any){
        console.log(error.message);
    }
    finally{
        console.log("Division is completed finally");
    }
}
divide(10,5);


 //A typescript program to handle error of fruit not present in list.


 function findFruit(fruit:string){
   let fruits = ["Apple",'Banana',"Watermelon","Kiwi"];
   try{
    if(fruits.indexOf(fruit) === -1){
        throw new Error("Fruit is not available");
        
   }
   console.log(fruit  +  " is  available ");
   }
   catch(error: any){
    console.log(error.message);
   }
   finally{
    console.log("Search finished finally")
   }
}
findFruit('Apple');

