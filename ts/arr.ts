
// ! union ( | )

console.log("\n\t\t\t  union \n")

let eid : number | string

eid = 101 
console.log("eid is ",eid)

eid = "abc103"
console.log("eid is ",eid)

// eid = false


// !  array 

console.log("\n\t\t\t  array \n")

let arr : (number | string)[] = [1,2,3,"hi","how",8]

let enames : string[] = ["miller","scott","blake","adams","smith"]
let empId : number [] = [101,102,103,104,105]

console.log(arr)
console.log(enames)
console.log(empId)


// ! nested arr 

console.log("\n\t\t\t nested array \n")

let nestedArr : (string | number | boolean) [][]

nestedArr = [["rahul",1,false], [45,"rohit"],["virat",18],[false,7,"dhoni"]]
                                                             
console.log(nestedArr)

// ! optional parameter in function 

console.log("\n\t\t\t optional parameter  \n")

let userDetails = (userName : string , userAge : number , userPh ?: number) : void=>{

    console.log("user name is ",userName)
    console.log("user age is ",userAge)
    if(userPh)
       console.log("user phone number is :",userPh)
}

userDetails("john",34,9735789456)
userDetails("miller",43)


// ! default parameter 

console.log("\n\t\t\t default parameter  \n")

let game = (characterName : string = "Guest" )=>{

    console.log("welocome to JUMANJI ",characterName)
}

game("BraveStone")
game("Spencer")
game()


// ! Object 

console.log("\n\t\t\t Object \n")

let student : {
    readonly  sname : string , 
    sid : number | string , 
    skills : string [],
    isActive ?: boolean
}

student= {
    sname : "john",
    sid : "abc101",
    skills : ["java","ts","node"],
    isActive : false
}

console.log(student)

delete student.isActive
student.sid = 101
// student.sname = "blake"

console.log(student)


// ! tuple 

console.log("\n\t\t\t tuple \n")


let t1 : [number,number,string]= [90,2,"hi"]

// t1[0] = "hi"
console.log(t1)