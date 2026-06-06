

//string comparison ===

let x=`jatin`
let y=`jatin`
let z=`jat`+`in`
let a=[`j`,`a`,`t`,`i`,`n`].join("")
let b=new String(`jatin`)  //object
let c=b.valueOf()
console.log(c)

console.log(x === c)  //false type of b is object and type of x is string
console.log(x === a)

console.log(typeof b)
