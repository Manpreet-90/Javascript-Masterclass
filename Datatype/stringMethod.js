let emailAddress=`Way2@gmail.com`
console.log(emailAddress.length)

console.log(emailAddress.toUpperCase()) //string immutable no change returns new string

console.log(emailAddress.toLowerCase()) //alraedy in heap mmy returning existinbg string

let x=`      HELLO     `
let result=x.trim()
console.log(result) //remove head and tail spaces

console.log(emailAddress.includes(`@gmail.com`))

console.log(emailAddress.indexOf(`y`))
console.log(emailAddress.indexOf(`com`))

console.log(emailAddress.startsWith(`way`))
console.log(emailAddress.endsWith(`com`))

//sunstring and slice
let userName=emailAddress.slice(0,2)
console.log(userName)

let domain=emailAddress.slice(-7)
console.log(domain)

let domain1=emailAddress.slice(7)
console.log(domain1)


let string_sub=emailAddress.substring(0,3) //include first and last index cant pass negative substring


console.log(string_sub)

//replacing

let newResult=emailAddress.replace("Way","ywa")
console.log(newResult)

let newResult_letter=emailAddress.replaceAll("y","z")
console.log(newResult_letter)