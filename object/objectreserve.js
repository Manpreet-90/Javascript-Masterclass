let user={
    'name':'jatin',
    age:34,
    isActive:true,
    marks:[34,56,78],
   
        let:100,  //reserved keywords are allowed as keys in object
        'class':'Data',
        for : 18
    }
console.log(user)
delete user.age
//traverse the object
for(let key in user)
{
 console.log(key, ":" , user[key])
  //console.log(key, ":" , user.key) //give undefined
}

let studentRef=Object.create(user) //use parent user properties in child  class
studentRef.name='joti'
console.log(studentRef)
console.log(Object.getPrototypeOf(studentRef))  //will print current object name value

///legacy

//console.log(studentRef._proto_.name)
console.log(Object.getPrototypeOf(studentRef).name)
console.log(studentRef.hasOwnProperty('isActive'))
console.log("-".repeat(30))