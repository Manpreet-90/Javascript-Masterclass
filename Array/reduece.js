let data=[10,20,30,40,50]
let sum=0
for(let value of data)
{
    sum+=sum+value

}
console.log(sum)

let result_new=data.reduce(function(accum,number){
 accum= accum+number
 return accum
},0)

console.log(result_new)