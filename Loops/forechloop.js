const data=["jatin","Pinky","Sweety","Manu","Carlos"]

data.forEach(function(user,index)
{
  //  console.log(user+ " " +index)

  //console.log(`${user},${index}`)
})

data.forEach((user,index)=>
   { console.log(user+ " " +index)
   // console.log(index)
   })


   data.forEach((user,index)=>
   { console.log(`Hello ${user}`)
   // console.log(index)
   })