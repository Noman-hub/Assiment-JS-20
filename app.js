console.log("conect JavaScript");

//Q.1
// Write a program that takes a positive integer from user &
// display the following in your browser.
// a. number
// b. round off value of the number
// c. floor value of the number
// d. ceil value of the number

//A.1

// var number = +prompt("3.45214");
// document.write("3.45214:" + number + "<br>");
// document.write("3:" + number + Math.round + "<br>");
// document.write("3:" + number + Math.floor + "<br>");
// document.write("4" + number + Math.ceil + "<br>"); 

//Q.2
// Write a program that takes a negative floating point
// number from user & display the following in your browser.
// a. number
// b. round off value of the number
// c. floor value of the number
// d. ceil value of the number

//A.2
// var number = +prompt("-2.673")
// document.write("-3" + number + "<br>")
// document.write("-3" + number + Math.random + "<br>");
// document.write("-3" + number + Math.floor + "<br>");
// document.write("-2" + number + Math.ceil + "<br>");

//Q.3
// Write a program that displays the absolute value of a
// number.
// E.g. absolute value of -4 is 4 & absolute value of 5 is 5

//A.3
//var number = +prompt("-4");
//var absoluteValue = Math.abs("-4");
//document.write("-4" + number + "-4" + absoluteValue);

//Q.4
// Write a program that simulates a dice using random()
// method of JS Math class. Display the value of dice in your
// browser.:

var diceValue = Math.floor(Math.random() * 6) + 1;
document.write("diceValue:" + diceValue);
