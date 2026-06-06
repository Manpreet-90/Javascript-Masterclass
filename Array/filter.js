let data=[10,43,87,17,90]

let adults=data.filter((value)=>value>=18)  //give aarray always whether we give array or object
console.log(adults)

let data1=[{'name':'jatin','age':34,'salary':4500},
{'name':'Jerry','age':37,'salary':400},
{'name':'Kohli','age':40,'salary':9000}]
console.log(data1.name)
console.log(data1.age)
console.log(data1.salary)

let result=data1.filter(function (value) {
 return value.salary>500
    
})

console.log(result)

console.log("-" .repeat(30))

let ans=data1.find(function(user){
    return user.age === 34
})

console.log(ans)

console.log("-" .repeat(30))

let ind_find=data1.findIndex(function(user){
    return user.age === 34
})


console.log(ind_find)