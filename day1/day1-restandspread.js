let numbers=[34 ,233,23,12]
console.log("without spread:",numbers)
console.log("with spread operator:",...numbers)

//rest and spread operator
//merging two array 
let MaxNums=[789,987]
let mergedArr=[...numbers,...MaxNums]
console.assert.log("merged arra:",mergedArr)

//rest Example
let add=(...values)=>{
    let res =values.reduce(
        (accumulator,ele)=>{
            return accumulator+ele
        }
    )
    console.log("add result:,res")
}
add(...numbers)
add(23,24,25,26,27,1,2,3,4,5,6)
let obj1={
    name:"ram pandey",
    age:20
}
let obj2={
    school:"abc school",
    fevsubject:"math"
}
let mergedobj={...obj1,...obj2}
console.log("merged obj:",merged)