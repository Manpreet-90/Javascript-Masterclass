let isActive =true
let isPresent=true
console.log(isActive)

//boolean if condition loop
//js handles boolean in different way
//any value convert into boolean value called type coercion

if('jatin')   //jatin nonmepty string,empty array,object empty called truthy 
                          //" "empty string falsy value total 8(0,-0,bigint,NaN,null,undefined,falsy)
{
    console.log(`hello`)
}

if({userName:`jatin`})   
{
    console.log(`object`)
}


if([])   
{
    console.log(`array truthy`)
}


if([false,true])   
{
    console.log(`array falsy`)
}

if("") 
{
    console.log(`falsy`)
}
