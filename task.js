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

let str = 'madam'
let res = "";

for(let i=str.length-1; i>=0; i--){
    res = res + str[i];
}

if(str == res){
    console.log("paindrome")
}else{
    console.log("not palindrome");
}