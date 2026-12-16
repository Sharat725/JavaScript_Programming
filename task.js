// let str = 'javascript'
// let res ="";

// for(let i =str.length-1; i>=0; i--){
//     res = res + str[i];
// }
// console.log(res);


// let str = 'javascript';

// let res = str.split('').reverse().join('')

// console.log(res)





// let num = 12345;

// let rev = 0;

// while (num > 0) {
//     let rem = num % 10;
//     rev = rev * 10 + rem;
//     num = Math.floor(num / 10);
// }

// console.log(rev);


// let num = 12345;

// let res = Number(num.toString().split('').reverse().join(''));

// console.log(res);



//palindrome

// let str = 'madam'
// let res = "";

// for(let i=str.length-1; i>=0; i--){
//     res = res + str[i];
// }

// if(str == res){
//     console.log("paindrome")
// }else{
//     console.log("not palindrome");
// }

//! JavaScript Programming

//*1
//? reverse
//   let str = "hello javascript";
//   let res = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     res = res + str[i];
//   }
//   console.log(res);

//*2
//? reverse using inbuilt method
//   let res = str.split("").reverse().join("");
//   console.log(res);

//*3
//?palindrome using inbuilt
//   let str2 = "level"
//   let res = str2.split("").reverse().join("");
//   console.log(res);
//   if(str2==res){
//     console.log("palindrome");
//   }else{
//     console.log("Not a palindrome");
//   }

//*4
//? palindrome
// let str = "level";
// let res = "";
// for (let i = str.length - 1; i >= 0; i--) {
//   res = res + str[i];
// }
// console.log(res);
// if(res==str){
//     console.log("Palindrome");
// }else{
//     console.log("Not a palindrome");
// }

//*5
//?reverse number
//   let num = 1234;
//   let rev = 0;
//   while (num != 0) {
//     let rem = Math.floor(num % 10);
//     rev = rev * 10 + rem;
//     num = Math.floor(num/10);
//   }
//   console.log(rev);

//*6
//? dynamic input for reverse num
// let inp = document.getElementById("inp");
// let p = document.getElementById("p");
// let btn = document.getElementById("btn");
// btn.addEventListener("click", () => {
//   let num = copy = inp.value;
//   let rev = 0;
//   while (num != 0) {
//     let rem = Math.floor(num % 10);
//     rev = rev * 10 + rem;
//     num = Math.floor(num / 10);
//   }
//   console.log(rev);
//   p.innerHTML = `<h1>the reversed value of ${copy} is ${rev} </h1>`;
// });

//*7
//? Even or Odd

// let num = parseInt(prompt("enter a number"));
// console.log(num);
// if(num%2==0){
// console.log("Even");
// }else{
//     console.log("Odd");
// }

//*8
//? Factorial of num

// let num = parseInt(prompt("enter a number"));
// console.log(num);
// let fact=1;
// for (let i = 1; i <= num; i++) {
//     fact=fact*i;
// }
// console.log(fact);

//*9
//? Fibonacci Series

// let num = parseInt(prompt("enter a number")),f0=0,f1=1,f2=0;
// console.log("The number is "+num);
// console.log(f0);
// console.log(f1);
// for (let i = 0; i <num; i++) {
//     f2=f0+f1;
//     console.log(f2);
//     f0=f1;
//     f1=f2;
// }

//*10
//? Sum of Numbers

// let num = parseInt(prompt("enter a number")),
//   sum = 0;
// console.log(num);
// while (num != 0) {
//   let rem = Math.floor(num % 10);
//   sum = sum + rem;
//   num = Math.floor(num / 10);
// }
// console.log(sum);

//*11
//? Armstrong Number

// let num =  parseInt(prompt("enter a number")),
//   sum = 0,
//   copy = num,
//   n = num,
//   count = 0;

// console.log(num);

// while (n != 0) {
//   n = Math.floor(n / 10);
//   count++;
// }

// while (num != 0) {
//   let rem = Math.floor(num % 10);
//   sum =sum+ Math.pow(rem, count);
//   num = Math.floor(num / 10);
// }

// console.log(sum);

// if (copy === sum) {
//   console.log("Armstrong Num");
// } else {
//   console.log("Not Armstrong Num");
// }

//*12
//?First max number in the given variables

// let a = 10,
//   b = 20,
//   c = 30;
// if (a > b && a > c) {
//   console.log(a, "is the greatest stored in a");
// } else if (b > a && b > c) {
//   console.log(b, "is the greatest stored in b");
// } else {
//   console.log(c, "is the greatest stored in c");
// }

//*13
//?First max number in the given variables using in build method

// let a = 10,
//   b = 20,
//   c = 30;
// console.log(Math.max(a, b, c));

//*14
//?First max number in the given array

// let arr = [10, 40, 20, 30],
//   max = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > max) {
//     max=arr[i];
//   }
// }
// console.log(max,"is the greatest in the array");

//*15
//?min number max number in the given array using sorting

// let arr = [10, 40, 20, 30];
// arr.sort((a, b) => {
//   return a - b;
// });
// console.log(arr[0]);

// arr.sort((a, b) => {
//   return b - a;
// });
// console.log(arr[0]);

//*16
//? find the vowel in a given string

// let str = "Hello World!";
// for (let i = 0; i < str.length; i++) {
//   if (
//     str[i] == "a" ||
//     str[i] == "e" ||
//     str[i] == "i" ||
//     str[i] == "o" ||
//     str[i] == "u"
//   ) {
//     console.log("The vowels ->",str[i],"is present.");
//   }
// }

//*17
//?Find the duplicate in the given string
// let str = "hello";
// for (let i = 0; i < str.length; i++) {
//     for (let j = i+1; j < str.length; j++) {
//         if(str[i]==str[j]){
//             console.log("the duplicate in the given string is",str[i]);
//         }
//     }
// }

//*18
//?Find the unique in the given string
// let str = "hello";
// let res = "";
// for (let i = 0; i < str.length; i++) {
//   if (!res.includes(str[i])) {
//     res = res + str[i];
//   }
// }
// console.log("the unique words in the given string is ", res.split(""));

//*19
//?Find the unique in the given string
// let str = "hello";
// let freq = {};
// for (let i = 0; i < str.length; i++) {
//   let ch = str[i];
//   if (freq[ch]) {
//     freq[ch]++;
//   } else {
//     freq[ch] = 1;
//   }
// }
// console.log(freq);