let numberData=[10,100,1,20,22]
//console.log(numberData.sort())

//let numberDataarray=[...numberData].sort()
//console.log("sorted array is" +numberDataarray)
//console.log(numberData)



//acsending order

numberData.sort(function(a,b)
{
    return(a-b)
})

console.log(numberData)

//descending order
//acsending order

numberData.sort(function(a,b)
{
    return(b-a)
})

console.log("descending order:"+numberData)