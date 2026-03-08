// you have 100 students, you wanted to display all the 100 students marks

// let student1 = 75;
// let student2 = 80;
// let student3 = 90;
// let student4 = 85;
// let student5 = 70;

// console.log(student1);
// console.log(student2);
// console.log(student3);
// console.log(student4);
// console.log(student5);

// for 100 students 100 lines of code we need to write
// so much of code
// repeated code
// very hard to maintain

// for loop is used to repeat the block of code multiple times

// for loop
// for(initialization; condition; increment/decrement){
//     // code to be executed
// }

// initialization: run once at the start of the loop
// condition: checked before each iteration, if true code block is executed
// increment/decrement: run after each iteration





// print the number 1to5
// for(let i=1; i<=5; i++){
//     console.log(i);
    
// }

// if i wanted access the array names, we have to access using array index ..array index starts from 0..arrarName[index]
// let mobiles=["LG", "OPPO","VIVO"]

// for(let i=0; i<mobiles.length; i++){
//     console.log(mobiles[i]);
    
// }

// sum of number using loop
// let sum=0;
// for(let i=1; i<=5; i++){
//     sum+=i;
    
// }
// console.log(sum);

// print even numbers between 1 to 100 and count total even numbers

// let count=0
// for(let i=1; i<=100; i++){
//     if(i%2===0){
//         console.log(i);
//         count++;
//     }
// }
// console.log("total even numbers are: ",count);


// for .....in(used to iterate over keys of an object or index of array)
// for......of(used to iterate over values of array, string, map etc)

// let mobiles=["OPPO","VIVO","LG","SAMSUNG" ];

// // for..in
// for(let mobile in mobiles){
//     console.log(mobile);
    
// }
// for(let mobile in mobiles){
//     if(mobiles[mobile]==="OPPO"){

//         console.log(mobile);
//     }
    
// }

// for...of
// for(let mobile of mobiles){
//     console.log(mobile)
// }

let mobile={
    name:"LG",
    price:20000,
    inStock:true
}
for (let key in mobile) {
    console.log(key+":::"+mobile[key])
    
    
}