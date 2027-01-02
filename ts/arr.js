"use strict";
// ! union ( | )
console.log("\n\t\t\t  union \n");
let eid;
eid = 101;
console.log("eid is ", eid);
eid = "abc103";
console.log("eid is ", eid);
// eid = false
// !  array 
console.log("\n\t\t\t  array \n");
let arr = [1, 2, 3, "hi", "how", 8];
let enames = ["miller", "scott", "blake", "adams", "smith"];
let empId = [101, 102, 103, 104, 105];
console.log(arr);
console.log(enames);
console.log(empId);
// ! nested arr 
console.log("\n\t\t\t nested array \n");
let nestedArr;
nestedArr = [["rahul", 1, false], [45, "rohit"], ["virat", 18], [false, 7, "dhoni"]];
console.log(nestedArr);
// ! optional parameter in function 
console.log("\n\t\t\t optional parameter  \n");
let userDetails = (userName, userAge, userPh) => {
    console.log("user name is ", userName);
    console.log("user age is ", userAge);
    if (userPh)
        console.log("user phone number is :", userPh);
};
userDetails("john", 34, 9735789456);
userDetails("miller", 43);
// ! default parameter 
console.log("\n\t\t\t default parameter  \n");
let game = (characterName = "Guest") => {
    console.log("welocome to JUMANJI ", characterName);
};
game("BraveStone");
game("Spencer");
game();
// ! Object 
console.log("\n\t\t\t Object \n");
