// 1)

// let butun = +prompt('Butun son kiriting')

// if(butun>0){
// 	console.log("son musbat")
// }else{
// 	console.log("son manfiy")
// }

// 2)

// let toq = +prompt('son kiriting')

// if(toq % 2){
// 	console.log('Toq son')
// }else{
// 	console.log('juft son')
// }

// 3)

// let toq = +prompt('son kiriting') 

// if(toq%2){
// 		console.log(`${toq} toq son`)
// }else{
// 	console.log(`${toq} juft son`)
// }

// 4)

// let son= +prompt("Son kiriting")
// let nume = +prompt('Son kiriting')
// let igro = +prompt('Son kiriting')


// if(son<=nume && nume<=igro){
// 	console.log(`${son}, ${nume}, ${igro} O'sish tartibida`)
// }else{
// 	console.log(`${son}, ${nume}, ${igro} Tartib togri emas`)
// }

// 5)

// let son = +prompt("Son kiriting	")
// let raq = +prompt('Son kiriting	')

// if((son%2 && raq%2 )||(son%2===0 &&raq%2===0)){
// 	console.log(`${son} va ${raq} Ikkisi ham  toq/juft son `)
// }else{
// console.log(`${son} va ${raq} Ikkisi ham juft/toq son emas `)}

// 6)

// let a =+prompt('Musbat yoki manfiy son kiriting')
// let b = +prompt('Musbat yoki manfiy son kiriting')
// let c = +prompt('Musbat yoki manfiy son kiriting')

// if(a>0 ||b>0 ||c>0){
// 	console.log(`${a}, ${b}, ${c}  sonlarining hech bo'lmaganda bittasi musbat`)
// }else{
// 	console.log(`${a}, ${b}, ${c} musbat son yo'l`)
// }

// 7)

// let son= +prompt('3 xonali raqam kiriting')
// 	let a = Math.floor(son / 100)
// 	let b = Math.floor((son % 100) / 10)
// 	let c = son % 10

// if (a !== b && a !== c && b !== c) {
// 	console.log(`${son} barcha raqamlar har xil`)
// } else {
// 	console.log(`${son} takrorlangan raqam bor`)
// }

// 8)

// let a = +prompt('Raqam kiriting')
// let b = +prompt("Hozir kiritilgan raqamni takroran kirit")
// let c = +prompt('yana kirit')

// if((a == b) || (b == a) ||(c == a)){
// 	console.log('kiritilgan raqamlarni hech bolmaganda 2tasi bir hil')
// }else{
// 	console.log('raqamlar xar xil')
// }

// 9)

let x1 = +prompt('x1 kiriting')
let y1 = +prompt('y1 kiriting')
let x2 = +prompt('x2 kiriting')
let y2 = +prompt('y2 kiriting')


if (x1 === x2 || y1 === y2 || Math.abs(x1 - x2) === Math.abs(y1 - y2)) {
	console.log('Farzin bir yurishda boradi ')
} else {
	console.log('Farzin bora olmaydi')
}







