//object literal

let user={
    'name':'jatin',
    age:34,
    isActive:true,
    marks:[34,56,78],
    greet: function(userName){
        console.log(`Hello!! ${userName}`)
    },

    address:
    {
        line1:'rua huberto',
        apartment:'nu36',
        city:'setubal',
        pincode:'2870123'

    }


}

console.log(user)

console.log("-".repeat(40))
console.log(user.name)
console.log(user['name'])
console.log(user.marks[0])

console.log(user.greet("Jatin"))

//nesting of objects

console.log(user.address.line1)
console.log(typeof user)

//traversing of the object

for (let key in user)
{
    console.log(key, ":",user[key])
}
