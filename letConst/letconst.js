var name
console.log(name)  //undefined
var name='Manu'
var name='Katarina'

console.log(name)  //show last output allow redeclaration of variable

if(true)
{
    var x='jatin'
}
console.log(x)   //print value which is out of block


//probles solved with let and const

//console.log(Newname)
//var Newname='Joti'  //undefined declare after and print first
//let Newname='Joti'  //error cant acces declaration later 




let age
 age=18
 age=78 //update thevalue
console.log(age)

let age1
console.log(age1)   //undefined


//redeclaration var allowed
var new_name
var new_name='Kite'
console.log(new_name)


//let not allowed re declartaion

let new_age
//let new_age=13
console.log(new_age)  //error mot allowed re declaration

//var allowed otof block variables access
if(true)
{
    var temp="hidden"
}
console.log(temp)


//let not allowed otof block variables access
/*if(true)
{
    let temp2="hidden"
}
console.log(temp2)  //temp2 not defined
*/

//let not allowed otof block variables access
if(true)
{
    let temp3="hidden"
    console.log(temp3)  //now will show output in block 
}


//const

const PI=3.14
//PI=3.2  //not allowed reintitiliatij
console.log(PI)

if (true)
{
    const dd="temp"
    console.log(dd)
}


//console.log(PI1)
//const PI1=6.7   //error

const data={name:'jatin'}
data.name='katarina'


console.log(data)
console.log(data.name)


const array=[10,20,40]
array[0]=67
console.log(array)