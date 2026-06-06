let userName=""
console.log(userName || "jatin")  //undefined was output but i dont want to show use fall back operator

//?? nullish coercing  (null and undefined)
console.log(userName ?? 'jatin')

let val=NaN
console.log(val ?? "kite")  //NaN
console.log(val || "kite")

//fall back vales are used for configuration files