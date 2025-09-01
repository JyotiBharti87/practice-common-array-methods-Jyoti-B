//Task 1: Create a multi-dimensional array called orders with two rows:

let orders =[
    ["Tea","Mocha", "Frappe"], //drink order
    ["ChocoCake" , "LavaCake" , "Donut"] //pastry order
];
//Task 2: Log the number of drinks and number of pastries by using .length on each n row.

console.log("Number of Drinks", orders[0].length); // Log the number of drinks
console.log(" Number of Pastries", orders[1].length); //: Log the number of pastries

//Task 3: Access Orders Using Bracket Notation

console.log(orders[0][1]); //Mocha
console.log(orders[1][0]); //ChocoCake

console.log(orders[0][0]); //Tea
console.log(orders[1][2]); //Donut

console.log(orders[0][2]); //Frappe
console.log(orders[1][1]); //LavaCake

//Task 4: Access Orders Dynamically with Variables
let row, item;
row = 1 ;
item = 0 ;
console.log("Pastries order :", orders[row][item]);

row = 0 ;
item = 2 ;
console.log("Drink order :", orders[row][item]);

//Task 5: Write a loop that logs all the items in the drink category, ensuring the loop dynamically adjusts to the number of items using .length.
for(let i = 0; i<orders[0].length; i++){
    console.log(orders[0][i]);
}

//Task 6: Add a New Order & Track Length
orders[0].push("flat white"); //updated drink
console.log("updated Number of drinks :", orders[0].length);

row = 0;
item = 3;
console.log("New customer drink order is :", orders[row][item]);
