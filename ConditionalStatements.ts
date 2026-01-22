/***********************************
 * CONTROL STATEMENTS :-
 * *********************************/
 /* Control statements control the flow of execution of a program.

 They are 3 types:

 1.Conditional statements
 2.Looping statements
 3.Jump statements      */

 /* 1) Conditional Statements:-
        if
        if-else
        else-if
        switch
   
    a> if statement:-Executes a block of code only when the condition is true.
        //Syntax:-

            if(condition){
                //code
            }                   */

    //Example:-
    let age =20;
    if(age>=18){
        console.log("Eligible to VOTE");
    }

    /* b>if-else statement:- Executes one block if the condition is true,otherwise another block is executed.
        //Syntax:-
        

            if(condition){
                //true block
            }else{
                //false block
            }                       */

    //Example:-
    let a='pen';
    let b='pen';
    if(b === a){
        console.log("Pen is sold for 10 rs/-");
    }else{
        console.log("The pen costs not 10rs/-");
    }

    /*c> else-if Ladder:- checks multiple conditions one by one.
        //syntax:-

        if(condition 1){
        }
        else if(condition 2){
        }
        else{
        }                   */

    //Example:-

    let marks=95;
    if(marks>=90){
        console.log("Grade A");
    }else if(marks>=50){
        console.log("Grade B");
    }else{
        console.log("fail")
    }


/*d> Switch Statement:- Used to select one block from many options.

//syntax :-
            switch(expression){
                case value1:
                    //code
                    break;
                case value2:
                    //code
                    break;
                default:
                    //code
            }                           */

//Example:-

let color='green';
switch(color){
    case 'red':
        console.log("The color is red");
        break;
    case 'pink':
        console.log("The color is pink");
        break;
    case 'skyblue':
        console.log("The color is skyblue");
        break;
    default:
        console.log("no color");
}