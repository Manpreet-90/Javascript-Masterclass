let userName
console.log(userName)
//js automatically assigns default value (undefined) value to unassigned variable
let person={name:'jatin'}
console.log(typeof person)
console.log(person.age)  //if attribute is not pesent in object show undefined

function greet(personName)
{
    console.log(`hello    ${personName}`)
}
//greet(`katarin`)
greet("")