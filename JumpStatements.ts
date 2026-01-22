/* Jump statements are control statements that are used to transfer the control of the program 1 part
 of the program to another part of the program .They are mainly used to change (or) stop the normal flow
 of loop.They are mainly used inside  INSIDE THE LOOPS AND FUNCTIONS to control how the program moves from
 one statement to another.

Types of JUMP statements:-
    1) break
    2) continue
    3) return

/*  1.break: The break statement is used to exit (stop) a loop or switch statement immediately.                   */
//Example:-
for(let i=1;i<=5;i++){
    if(i == 4){
        break;
    }
    console.log(i);             //Loop stops when i becomes 3

}


//  2.continue: The continue statement skips the current iteration and moves to next iteration of the loop.
// Example:-

for(let i=1;i<=5;i++){
    if(i == 3){
        continue;
    }
    console.log(i);
}


//3.return : The return statement is used to exit from a function and optionally return a value.
function add(a:number,b:number){
    return a+b;
}
console.log(add(4,7));          //function ends and gives result using return.


/* JUMP STATEMENT                       PURPOSE

    BREAK                               EXIT LOOP OR SWITCH
    CONTINUE                            SKIPS CURRENT ITERATION AND MOVES FURTHER
    RETURN                              EXITS FROM FUNCTION                                                 */