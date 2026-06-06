let data=new Object()
console.log(data)
data.name='jagtin'
data.age=65
data.marks=[10,76,98]
console.log(data)

//3rd way of object creation
let student=Object.create(null) //create object suing prototype
student.name='Riya'
student.age=65
console.log(student)
console.log(Object.getPrototypeOf(student))
console.log(student.userName)