// switch is used when we want to compare one value with multiple fixed values

// switch (expression){
//     case value1:
//         Code 
//     break

//     case value2:
//         code 
//     break
// }

// let role="viewer";
// switch(role){
//     case "admin":
//         console.log("give full access");
//     break
//     case "editor":
//         console.log("edit access");
//     break
//     case "viewer":
//         console.log("read only access");
//     break
//     default:
//         console.log("no access");
// }

let orderStatus = "SHIPPED"

switch (orderStatus) {
    case "PLACED":
        console.log("order is placed succesfully");
        
        break;
    case "SHIPPED":
        console.log("order is shipped");
        
        break;
    case "SHIPPED":
        console.log("order is delivered");
        break;

    default:
        console.log("invalid order");
        
}

// let role="editor"

// switch (role){
//     case"admin":
//         console.log("give full acces");
//     case "editor":
//         console.log("give editor access");
        
    
// }