"use strict";
console.log('\n\t\t interface in ts \n');
let stu1 = {
    sname: "rahul",
    sid: "abc123",
    skills: ["sql", "java"],
    address: {
        town: "vadapalani",
        pin: 765432
    },
    isActive: false
};
let stu2 = {
    sname: "rohit",
    sid: "abc987",
    skills: ["js", "ts"],
    address: {
        town: "arumbakkam",
        pin: 895634
    },
    isActive: true
};
console.log("\n\t\t student1 data \n");
console.log(stu1);
console.log("\n\t\t student2 data \n");
console.log(stu2);
console.log("\n\t\t\t interface with optinal  \n");
let emp1 = {
    ename: "miller",
    eid: 101,
    gender: "male",
    sal: 54321.90,
    phNo: 9735789098
};
let emp2 = {
    ename: "sneha",
    eid: "abc908",
    gender: "female",
    sal: 35608.20,
};
console.log("\n\t\t emp1 details \n");
console.log(emp1);
console.log("\n\t\t emp2 details \n");
console.log(emp2);
// ! inheritance in interface
console.log("\n\t\t\t inheritance in interface  \n");
let dog1 = {
    name: "bob",
    breed: "lab",
    bite() {
        console.log("bites unknown people");
    },
    color: "brown",
    sound() {
        console.log("barks");
    },
    isDomestic: true
};
// ! multiple inheritance in interface
console.log("\n\t\t\t multiple inheritance in interface \n");
let phone1 = {
    brand: "samsung",
    price: 54321.90,
    color: "black",
    calling() {
        console.log("it can do calling audio and video");
    },
    music() {
        console.log("it can pla audio music");
    },
    takePhoto() {
        console.log("it can take photos in 1x , 2x, 3x till 100x");
    },
};
