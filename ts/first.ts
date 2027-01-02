
let a = 100
console.log(a)
console.log(typeof a )

// a = "hi"


// ! type annotation


// variablename : type

let ename : string = "ename"
let eid : number = 101
let isMarried : boolean = false 


// ! type inference 

let sname  = "john"
let sid = 203


// ! special datatype


console.log("\n\t\t\t any datatype \n")

let x : any

x = 10 
console.log(10)
console.log(x + 90)
// console.log(x.toUpperCase())

x = "hi"
console.log(x)
console.log(x.toUpperCase())
// console.log(x*4)

x = false
console.log(x)
// console.log(x.slice(0,8))


// ! unknown 
console.log("\n\t\t\t unknown datatype \n")

let b : unknown

b = 10 
console.log(b)

if(typeof b == "number")
    console.log(b + 90)

b = "hi"
console.log(b)

if(typeof b == "string")
    console.log(b.toUpperCase())


b = false

console.log("\n\t\t\t void datatype \n")

let add = (a : number , b : number) : void=>{
    
    console.log(a + b)
    
}

add(123,27)


// ! 4. never 

console.log("\n\t\t\t never datatype \n")


function continuous() : never
{
    console.log("start")
    let i=1 ; 
    while(true)
        {
            console.log(i)
            
        }
        console.log("end")
    }

// continuous()



// ! function with number return type 

console.log("\n\t\t\t function with number return type \n")

// reverse the number 


let reverseNumber = (num : number) : number=>{

    console.log("orginal number is ",num)
    let rev  = 0 ;
    while(num > 0)
        {
            let ld  = num % 10 ;
            rev = rev * 10 + ld ; 
            num = Math.floor( num / 10 ); 
    }
    return rev ;
}

console.log("reverse number is ",reverseNumber(123))
console.log("reverse number is ",reverseNumber(789))



// ! function with boolean return type 

console.log("\n\t\t\t function with boolean return type \n")


let isPalindrome = (s : string) : boolean=>{
    
    let rev = s.split("").reverse().join("")
    
    return rev == s
}                                                            

console.log(isPalindrome("madam"))
console.log(isPalindrome("mam"))
console.log(isPalindrome("maaadbaam"))


// ! function with string return type 

console.log("\n\t\t\t function with string return type \n")


let removeDuplicate = (s : string) : string=>{

    let ans : string = ""

    for(let ch of s)
    {
        if( !ans.includes(ch))
            ans = ans + ch
    }
    return ans;
}

console.log(removeDuplicate("malayalam"))
console.log(removeDuplicate("hello"))