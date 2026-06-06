const data=["jatin","Pinky","Sweety","Manu","Carlos"]


//for loop simple
for(let index=0;index<=data.length;index++)
{
    console.log(data[index])
}

//for of  array and string

for(let userName of data)
{
    console.log(userName)
}

//string print using for of loop

const user="jagtar"
for(let character of user)
{
    console.log(character)
}

//print character using forloop simple

for (let index=0;index<=user.length;index++)
{
    console.log("using for loop" +user[index])
}

//for in index values (arrays)

for (let x in data)
{
    console.log(x)
}

let response={UserName:'jatin',age:34,gender:'male'}
for(let x in response)  //for in used on object will give keys
{
    console.log(x+ "  "+response[x])
}
