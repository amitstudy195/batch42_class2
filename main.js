// if statement executes a block of code only if the condition is true

//if(condition){
// code... if the condition is true 
// }



// let age=17,20;
// if(age>=18){
//     console.log("Eligible to vote");
    
// }else{
//     console.log("not Eligible to vote");
    
// }

// let userName="amit";
// let password="12345";
// if(userName==="amita" && password==="12345"){
//     console.log("login successful");
    
// }else{
//     console.log("invalid user");
    
// }

// let temperature=35;
// if(temperature>40){
//     console.log("very hot");
    
// }else if(temperature>30){
//     console.log("hot");
    
// }else if(temperature>20){
//     console.log("normal");
    
// }else{
//     console.log("cold");
    
// }

// let role="editor";
// if(role==="admin"){
//     console.log("give him full access");
    
// }else if(role==="editor"){
//     console.log("just only give the editor access");
// }else if (role==="viewer"){
//      console.log("only give read access")
// }else{
    // console.log("no access");
    
// }

// nested if else

    let userName="admin"
    let password="1234"

    if(userName==="admin"){
        // only check password if username is correct
        if(password==="1234"){
            console.log("login successful");
            
        }else {
            console.log("wrong password");
            
        }
        
    }else{
        console.log("wrong username");
        
    }

    // bank loan approval
    let age=30;
    let hasProperty=true;
    let creditScore=760;

    if(age>=21){
        if(hasProperty && creditScore>=700){
            console.log("loan aprroved");
            
        }else{
            console.log("loan is rejected due to some issue");
            
        }
    }else{
        console.log("not eligible age");
        
    }