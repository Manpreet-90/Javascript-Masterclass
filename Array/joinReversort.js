let path=['net','python','java']
let result=path.join("%")
console.log(result)



//spread operator not to do changes in original array

let x=[...path].reverse()   ///cfeated shaloow copy of original array

console.log(x)
console.log(path)  //originl remains same


//with for loop to not intact original array

let names=['sdet','manual','automation']
let backup=[]
for(let index=0;index<names.length;index++)
{
backup[index]=names[index]
}
console.log(backup)
console.log(names)