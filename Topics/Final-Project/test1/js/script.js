/**
 * Seakrak cafe
 * Ahmed Ameen
 *
 * 
 *
 * 
 * 
 */

// The speech itself as an array of strings


const coffee = {
  name: "coffee",
  x: 70,
  y: 300,
  size: 40,
  fill: "brown",
}

const tea = {
  name: "tea",
  x: 120,
  y: 300,
  size: 40,
  fill: "beige",
}

const caramel = {
  name: "caramel",
  x: 200,
  y: 270,
  size: 40,
  fill: "#f68300",
}
const hazelnut = {
  name: "hazelnut",
  x: 200,
  y: 300,
  size: 40,
  fill: "#e7ff71",
}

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
}

orders = [coffee, tea];
syrups = [caramel, hazelnut];
customers = [customer];
customerOverlap = [false];
let hand = undefined;
let finish = false;
let correctOrder
let wrongOrder
let selectedItem;

/// step 1
function generateOrder() {
  correctOrder = random(orders)
  console.log("Correct order is", correctOrder.name)
}


function setup() {
  // Create the canvas
  createCanvas(400, 400);
  // Create the ball
  generateOrder();
}

function draw() {
  background("#87ceeb");

  //drawOrder();
  drawCustomer();
  drawTable();
  drawOrder();
  drawSyrup();
}




function mousePressed() {
  selectIngredient()

  // selectSyrup()

  selectCustomer()

  // checkSelected()
}

// function checkSelected() {
//   if (hand === undefined) {
//     console.log("Please select ingredient first!")
//     return
//   }

//   if (customerOverlap[0] && hand !== correctOrder) {
//     console.log("That's not my order!")
//     return
//   }

//   if (customerOverlap[0] && hand === correctOrder) {
//     console.log("Thanks for selecting the right order, have a good day!")
//     generateOrder();
//   }
// }

function selectIngredient() {
  for (let order of orders) {
    if (checkOverlap(order)) {
      hand = order;
      console.log(order.name)
    }
  }
  for (let syrup of syrups) {
    if (checkOverlap(syrup)) {
      console.log(syrup.name)
    }
  }
}


// for (let i = 0; i <= overlaps.length - 1; i++) {
//   overlaps[i] = checkOverlap(orders[i]);
// }

// if (overlaps[0]) {
//   hand = orders[0]
//   console.log("coffee")

// }
// if (overlaps[1]) {
//   hand = orders[1]
//   console.log("tea")

// }


function selectCustomer() {
  // for (let i = 0; i <= customerOverlap.length - 1; i++) {
  //   overlap[i] = checkOverlap(customers[i]);
  // }
  if (checkOverlap(customer)) {

    if (hand === undefined) {
      console.log("Please select ingredient first!")
    }
    else if (hand !== correctOrder) {
      console.log("That's not my order!")
    }
    else if (hand === correctOrder) {
      console.log("Thanks for selecting the right order, have a good day!")
      generateOrder();
    }
  }
}


// function checkIngredient() {
//   for (let i = 0; i <= overlaps.length - 1; i++) {
//     overlaps[i] = checkOverlap(orders[i]);
//   }

//   if (overlaps[0]) {
//     hand = correctOrder
//     console.log("coffee")

//   }
//   if (overlaps[1]) {
//     hand = correctOrder
//     console.log("tea")

//   }
//   return hand

// }

function checkOverlap(element) {
  const d = dist(mouseX, mouseY, element.x, element.y);
  const overlap = (d < element.size / 2);

  return overlap;
}
// function checkCustomerOverlap(element) {
//   const d = dist(mouseX, mouseY, element.x, element.y);
//   const customerOverlap = (d < element.size / 2);

//   return customerOverlap;
// }

// function assignCustomerOrder(order) {

//   let customer_x_1 = customer.x - customer.size;
//   let customer_y_1 = customer.y - customer.size;
//   let customer_x_2 = customer.x + customer.size;
//   let customer_y_2 = customer.y + customer.size;

//   if ((mouseX >= customer_x_1 && mouseX <= customer_x_2) && (mouseY >= customer_y_1 && mouseY <= customer_y_2)) {
//     hand = order;
//     console.log("Customer assigned", hand)
//     return
//   }

//   console.log("Please select an item")

//}




function drawOrder() {
  for (let i = 0; i <= orders.length - 1; i++) {
    push();
    fill("#000000cb");
    textSize(40);
    text(correctOrder, 25, 25);
    pop();
  }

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
function drawOrder() {
  for (let i = 0; i <= orders.length - 1; i++) {
    push();
    noStroke();
    fill(orders[i].fill);
    ellipse(orders[i].x, orders[i].y, orders[i].size);
    pop();
  }
}
function drawSyrup() {
  for (let i = 0; i <= syrups.length - 1; i++) {
    push();
    noStroke();
    fill(syrups[i].fill);
    ellipse(syrups[i].x, syrups[i].y, syrups[i].size);
    pop();
  }
}

