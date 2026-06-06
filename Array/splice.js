let data=[10,20,40,50,60]

//splice=remove,replace,insert
let result=data.splice(0,2)

//remove
console.log(result) //show removed elements
console.log(data)  //modified original array

//insert
let ans=data.splice(0,0,44,11,65,87,99) //starting 0 index delete 0 element inert 44 
console.log(ans)
console.log(data)

//replace

let rep=data.splice(1,0,54) //starting 0 index delete 0 element inert 44 
console.log(rep)
console.log(data)