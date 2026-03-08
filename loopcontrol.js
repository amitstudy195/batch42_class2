// break ... stop the loop completely

// continue....skips only the current iteration

// for(let i=1; i<=10; i++){
//     if(i===5){
//         break;
//     }
//     console.log(i);
    
// }

// for(let i=1; i<=10; i++){
//     if(i===5){
//         continue
//     }
//     console.log(i);
    
// }

// let age=[25,30,-1,40,2,35];

// for (let i=0; i<age.length; i++){
//     if(age[i]<=0){
//         continue;
//     }
//     console.log("valid age:",age[i]);
    
// }

// let orders=[101,]


// 1)Count how many numbers between 1 and 100 are divisible by 3.
//   let count=0;
// for(let i=1;i<=100;i++){
//     if(i%3===0){
//         count++
//     }

// }
// console.log(count);


// 2)Print numbers from 10 to 1 using a loop.
// for(let i=10;i>0;i--){
//     console.log(i);
    
// }

// 3)Find the sum of all elements in an array.
// const arr=[2,3,5,6,8]
// let sum=0;
// for(let i of arr){
    //     sum=sum+i;
    // }
    // console.log(sum)
    
// 4)Find the largest number in an array.
    // const arr =[2,3,5,6,8]
    //     let lgNo= arr[0]
    // for(let i=1;i<arr.length;i++){
    //     if(arr[i]>lgNo){
    //         lgNo=arr[i]
    //     }
    // }
    // console.log(lgNo);
// 5)Find the smallest number in an array.
const arr =[2,3,5,6,8,1]
        let smNo= arr[0]
    for(let i=1;i<arr.length;i++){
        if(arr[i]<smNo){
            smNo=arr[i]
        }
    }
    console.log(smNo);