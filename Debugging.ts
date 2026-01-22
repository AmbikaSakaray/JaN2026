/*************************
 * DEBUGGING :-
 * ************************/

//A bug is a mistake in code that produces incorrect results
//Debugging is the process of finding , analyzing and fixing mistakes(bugs) in a program.
/* WHY DEBUGGING ?
    Even if code compiles:
    1.Logic errors can exist
    2.Wrong output may come
    3.Program can crash
Debugging helps us identify where the problem is and how to fix issue. */

//1.Debugging with console.log
let a =10;
let b = 0;
console.log("value of a:",a);
console.log("value of b", b);
let c=a/b;
console.log("Result: ",c);



//2.Using Typescript compiler: Typescript itself finds many errors begore running
let num:number=10;
//num='Hello';(compile time error)



//3.Using the Debugger keyword
let x = 5;
console.log(a);
debugger;
let y=x+10;
console.log(y);  //when you run in debug node,execution stops at debugger



/* Debugging in Typescript means:
use console.log()
fix compile errors
use VS code debugger FOR
use breakpoints(RED DOT)
Use debugger keyword*/


