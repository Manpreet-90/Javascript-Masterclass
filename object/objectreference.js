let person={
    name:'manu',
    'name 1':'tanu' ,// if key name has space to acces use []
    age:14,
    city:'Pune'
}

console.log(person)
person.contactno=6578990  //add the prperties to objects
console.log(person)
console.log(person.contactno) //acces the property withg '' or dot
console.log(person['name 1']) //lkey name has space acces usingh []

person.city='Mumbai'   //update the property
console.log(person)  

//delete prperty
delete person.contactno
console.log(person)

console.log(`..........Phase 2.......`)
let a=10
let b=20
console.log(`value of a=${a} and value of b =${b}`)
let c=a  // c has value of primitive datatype
console.log(`c=${c}`)
a=20
console.log(`a=${a} b=${b} c=${c}`)  

console.log(`.....phase 3.......`)
let user={
    name:'Raj'
}
console.log(user.name)

let x=user
x.name='Amit'
console.log(x.name)
console.log(user.name)

//check proprty is present in object
console.log('name' in user)
console.log(user.hasOwnProperty('name'))