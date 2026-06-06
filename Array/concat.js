let a=[10,20,30]
let b=[40,50]
let c=[60]

let ans=a.concat(b,c)  //create new array not effecting old array
console.log(ans)

console.log([...a,...b,...c])   //merging of arrays using spread operator

ans.forEach(function(value,index){
    console.log(`${index} == ${value}`)
})