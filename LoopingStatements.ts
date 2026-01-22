/*************************************
 * LOOPING STATEMENTS :-
 * ***********************************/
 /* Looping statements are control statements that allow a block of code to be executed repeatedly as long
    as the given condition is true.   
    
    Looping statements are used to execute the same set of instructions multiple times without writing
    the code again and again.....

    They are of 3 types:
    1> for Loop
    2>While  Loop
    3>Do-while Loop                 

    1.for loop :- Repeats a block of code for a fixed number of times
      syntax:-

      for(initialization; condition; increment){
            //code
      }                                                                                              */

    //Example:-
    for(let i=1;i<=5;i++){
        console.log(i);
    }

    /*2.While loop:- Executes code as long as the condition is true.

        syntax:-

        initialization
        while(condition){
            increment
            }                                                                                       */

    //Example:-
    let i=100;
    while(i<=125){
        console.log(i);
        i++
    }

    /*3.do-while Loop :-Executes code atleast once and after that the condition is checked.

    //syntax:-

    do{
        //code
    }while(condition);                                                                          */

    //Example:-
    let n=1;
    do{
        console.log(n);
        n++;
    }while(n<=5);