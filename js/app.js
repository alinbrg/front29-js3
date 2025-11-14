const city = "zugdidi".toLowerCase();
let deliveryPrice = 0;
let totalPrice = 250;
// if (city === "tbilisi") {
// 	deliveryPrice = 10;
// } else if (city === "kutaisi" || city === "zugdidi") {
// 	deliveryPrice = 15;
// } else if (city === "batumi") {
// 	deliveryPrice = 20;
// } else {
// 	deliveryPrice = 25;
// }

switch (city) {
	case "tbilisi":
		deliveryPrice = 10;
		break;
	case "kutaisi":
	case "zugdidi":
		deliveryPrice = 15;
		break;
	case "batumi":
		deliveryPrice = 20;
		break;
	default:
		deliveryPrice = 25;
		break;
}

// if (deliveryPrice) {
// 	console.log(`Delivery to ${city} will cost ${deliveryPrice} lari`);
// } else {
// 	console.log(`We do not deliver to ${city}`);
// }

// deliveryPrice
// 	? console.log(`Delivery to ${city} will cost ${deliveryPrice} lari`)
// 	: console.log(`We do not deliver to ${city}`);

let discount = totalPrice > 300 && city === "tbilisi" ? 20 : 0;

// if(totalPrice > 300 && city === "tbilisi" ){
//   discount = 20;
// }else{
//   discount = 0;
// }
// if (deliveryPrice >= 100 && deliveryPrice <= 300) {
// 	console.log("Delivery price is between 100 and 300");
// }

// Boolean(city)  !!city -> true / false

let myArr = [34, 25, 400, 124, 67, 89];
let sum = 0;

for (let i = 0; i < myArr.length; i++) {
	// if (myArr[i] % 100 === 0) {
	// 	break;
	// }

	// if (myArr[i] % 100 === 0) {
	// 	continue;
	// }

	// console.log("Current element:", myArr[i]);
	sum += myArr[i];
}

// console.log("Final sum:", sum);

let j = 0;
// while (j < 10) {
// 	console.log("Current j:", j);
// 	j++;
// }

let k = 10;
do {
	// console.log("Current k:", k);
	k++;
} while (k < 10);

console.log("--- End of app.js ---");
