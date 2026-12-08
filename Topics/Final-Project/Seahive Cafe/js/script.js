/**
 * Seehive cafe
 * Ahmed Ameen
 *
 * 
 *
 * 
 * 
 */

// The speech itself as an array of strings

const ingredients = [
  {
    name: "coffee",
    x: 70,
    y: 300,
    size: 40,
    fill: "brown",
  },
  {
    name: "tea",
    x: 120,
    y: 300,
    size: 40,
    fill: "beige",
   
  }
]

const table = {
  x: 200,
  y: 400,
  width: 400,
  height: 300,
}

const customer = {
  x: 200,
  y: 200,
  size: 200,
  fill: "pink",
  name: "omar",
  order: "coffee"
}

let hand = undefined;
let finishOrder = false;
let selectedItem;


function setup() {
  // Create the canvas
  createCanvas(400, 400);
  // Create the ball

}

function draw() {
  background("#87ceeb");



  drawCustomer();
  drawTable();


  for (let ingredient of ingredients) {
    drawIngredient(ingredient);
  }
}




function mousePressed() {
  // for (let ingredient of ingredients) {
  //     checkIngredient(ingredient);
  // }
  
  if (selectedItem === undefined || selectedItem === "unknown") {
    selectedItem = checkIngredient();
    console.log(selectedItem)
  }

  console.log(selectedItem)
  assignCustomerOrder(selectedItem);
}

function checkIngredient() {
  let coffee_x_1 = ingredients[0].x - ingredients[0].size;
  let coffee_y_1 = ingredients[0].y - ingredients[0].size;
  let coffee_x_2 = ingredients[0].x + ingredients[0].size;
  let coffee_y_2 = ingredients[0].y + ingredients[0].size;

  let tea_x_1 = ingredients[1].x - ingredients[1].size;
  let tea_y_1 = ingredients[1].y - ingredients[1].size;
  let tea_x_2 = ingredients[1].x + ingredients[1].size;
  let tea_y_2 = ingredients[1].y + ingredients[1].size;

  if ((mouseX >= coffee_x_1 && mouseX <= coffee_x_2) && (mouseY >= coffee_y_1 && mouseY <= coffee_y_2)) {
    return "coffee";
  } if ((mouseX >= tea_x_1 && mouseX <= tea_x_2) && (mouseY >= tea_y_1 && mouseY <= tea_y_2)) {
    return "tea"
  }

  return "unknown"
}

function assignCustomerOrder(order) {

  let customer_x_1 = customer.x - customer.size;
  let customer_y_1 = customer.y - customer.size;
  let customer_x_2 = customer.x + customer.size;
  let customer_y_2 = customer.y + customer.size;

  if ((mouseX >= customer_x_1 && mouseX <= customer_x_2) && (mouseY >= customer_y_1 && mouseY <= customer_y_2)) {
    hand = order;
    console.log("Customer assigned", hand)
    return
  }

  console.log("Please select an item")

}

function checkCustomer() {
  // Did they click on the customer? (Is the mouse in the customer circle?)
  // Distance check
  const d = dist(mouseX, mouseY, customer.x, customer.y);
  const cosOverlap = (d < customer.size / 2);

  // Is the player holding an ingredient?
  if (hand !== undefined) {

  }
  // if (hand !== undefined)

  // If yes, is it the right one?
  // if (_ingredient === customer.order){

  // }
  // if (_ingredient.name === customer.order)

  // If not, then the customer is annoyed
}

function drawCustomer() {
  push();
  noStroke();
  fill(customer.fill);
  ellipse(customer.x, customer.y, customer.size);
  pop();
}
function drawTable() {
  push();
  rectMode(CENTER);
  noStroke();
  fill("#b86b30")
  rect(table.x, table.y, table.width, table.height);
  pop();
}
function drawIngredient(ingredient) {
  push();
  noStroke();
  fill(ingredient.fill);
  ellipse(ingredient.x, ingredient.y, ingredient.size);
  pop();
}

