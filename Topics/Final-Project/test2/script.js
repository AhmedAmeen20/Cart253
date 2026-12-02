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
  x: 200,
  y: 400,
  size: 40,
  fill: "#8f3e00",
};

const tea = {
  name: "tea",
  x: 250,
  y: 400,
  size: 40,
  fill: "beige",

};

const caramel = {
  name: "caramel",
  x: 250,
  y: 330,
  size: 40,
  fill: "#f68300",
};

const hazelnut = {
  name: "hazelnut",
  x: 250,
  y: 370,
  size: 40,
  fill: "#e7ff71",
};

const ice = {
  name: "ice",
  x: 50,
  y: 370,
  size: 40,
  fill: "#88d3ff",
};

const hot = {
  name: "hot",
  x: 50,
  y: 320,
  size: 40,
  fill: "#ff0000",
};

const cow = {
  name: "cow milk",
  x: 200,
  y: 340,
  size: 40,
  fill: "white"

};
const oat = {
  name: "oat milk",
  x: 200,
  y: 370,
  size: 40,
  fill: "yellow"

};

const hand = {
  drink: undefined,
  syrup: undefined,
  temperature: undefined,
  milk: undefined,
}

const customer = {
  x: 650,
  y: 260,
  size: 200,
  fill: "pink",
  name: "omar",
};
drinks = [coffee, tea];
syrups = [caramel, hazelnut];
temperatures = [ice, hot];
milks = [cow, oat];
customers = [customer];
let order = undefined
let correctDrink
let correctSyrup
let correctTemp;
let correctMilk;
let bg = undefined;
let table
let money = 1000;
const orderDisplayDuration = 5000;
let orderDisplayStartedAt = 0;
let box = {
  x: 250,
  y: 147,
  width: 300,
  height: 125,

};

/// step 1
function generateOrder() {
  // order is the constant that has all the necessary ingredients to make a drink
  // and it is randomized

  order = {
    drink: random(drinks).name,
    syrup: random(syrups).name,
    temperature: random(temperatures).name,
    milk: random(milks).name,
  }
  orderDisplayStartedAt = millis();
  console.log(order)
  // generateTakingOrder()

}
// function generateCustomer() {
//   for (let drinkChoice of drinks) {
//     if (generateTakingOrder(drinkChoice)) { }
//   }
//   for (let syru of syrups) { }
//   for (let temp of temperatures) { }
//   for (let milk of milks) { }


// }
function generateCustomerOrder() {
  push();
  fill("#ffffff");
  stroke("#f49600");
  strokeWeight(3);
  rect(box.x, box.y, box.width, box.height, 25);
  noStroke();
  textSize(23);
  fill("#f5dc00f4");
  text(
    `Can I have ${order.drink} with\n${order.syrup}, ${order.milk}, and\n${order.temperature}?`,
    box.x + 18,
    box.y + 20,
    box.width - 36
  );
  pop();
}

function generatePositiveResponse() {

  if (checkOverlap(customer)) {

    if (hand.drink === order.drink && hand.syrup === order.syrup && hand.milk === order.milk && hand.temperature === order.temperature) {
      push();
      fill("#ffffff");
      stroke("#f49600");
      strokeWeight(3);
      rect(box.x, box.y, box.width, box.height, 25);
      noStroke();
      textSize(23);
      fill("#f5dc00f4");
      text(
        `thanks dumbass`,
        box.x + 18,
        box.y + 20,
        box.width - 36
      );
      pop();

      console.log("Thanks for selecting the right order, have a good day!")
    }
    else {
      console.log("not my order")
    }
  }
}
// push();
// fill("#ffffff");
// stroke("#f49600");
// strokeWeight(3);
// rect(box.x, box.y, box.width, box.height, 25);
// noStroke();
// textSize(23);
// fill("#f5dc00f4");
// text(
//   `thanks dumbass`,
//   box.x + 18,
//   box.y + 20,
//   box.width - 36
// );
// pop();


async function setup() {
  // Create the canvas
  createCanvas(800, 600);

  bg = loadImage('assets/images/cafeBG.png');
  table = loadImage('assets/images/table.png')
  // Create the ball
  generateOrder();
}

function draw() {

  background(bg);

  text(hand.drink, 100, 100)
  text(hand.syrup, 140, 100)



  drawCustomer();
  image(table, 0, 0);
  drawDrinks();
  drawSyrups();
  drawtemperature();
  drawMilk();
  if (millis() - orderDisplayStartedAt < orderDisplayDuration) {
    generateCustomerOrder();
  }

}




function mousePressed() {
  //this presses the ingredients and puts it in your hand
  selectIngredient()
  console.log(hand)
  //this gives the customer the order and makes sure its the right one
  selectCustomer()
  generatePositiveResponse()
}
function selectIngredient() {
  //checks if the selected ingredient is the same one as the one the customer wanted
  for (let drinkChoice of drinks) {
    if (checkOverlap(drinkChoice)) {
      //   console.log("you chose the right drink!")
      console.log(drinkChoice.name)
      hand.drink = drinkChoice.name
    }

  };


  for (let syru of syrups) {
    //checks if the selected ingredient is the same one as the one the customer wanted
    if (checkOverlap(syru)) {

      console.log(syru.name)
      hand.syrup = syru.name
    };


  }

  for (let temp of temperatures) {
    //checks if the selected ingredient is the same one as the one the customer wanted
    if (checkOverlap(temp)) {
      console.log(temp.name)
      hand.temperature = temp.name
    }
  }
  for (let milk of milks) {
    //checks if the selected ingredient is the same one as the one the customer wanted
    if (checkOverlap(milk)) {
      console.log(milk.name)
      hand.milk = milk.name
    }
  }


}



function selectCustomer() {
  //checks if the customer order is the same one as the one the ones we selected
  if (checkOverlap(customer)) {

    if (hand === undefined) {
      console.log("Please select ingredient first!")
    }

    else if (hand.drink === order.drink && hand.syrup === order.syrup && hand.milk === order.milk && hand.temperature === order.temperature) {
      console.log("Thanks for selecting the right order, have a good day!")

      generateOrder();
    }
    else {
      console.log("not my order")
    }
  }
}

function checkOverlap(element) {
  const d = dist(mouseX, mouseY, element.x, element.y);
  const overlap = (d < element.size / 2);

  return overlap;
}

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
function drawDrinks() {
  for (let i = 0; i <= drinks.length - 1; i++) {
    push();
    noStroke();
    fill(drinks[i].fill);
    ellipse(drinks[i].x, drinks[i].y, drinks[i].size);
    pop();
  }
}
function drawSyrups() {
  for (let i = 0; i <= syrups.length - 1; i++) {
    push();
    noStroke();
    fill(syrups[i].fill);
    ellipse(syrups[i].x, syrups[i].y, syrups[i].size);
    pop();
  }
}
function drawMilk() {
  for (let i = 0; i <= milks.length - 1; i++) {
    push();
    noStroke();
    fill(milks[i].fill);
    ellipse(milks[i].x, milks[i].y, milks[i].size);
    pop();
  }
}
function drawtemperature() {
  for (let i = 0; i <= temperatures.length - 1; i++) {
    push();
    noStroke();
    fill(temperatures[i].fill);
    ellipse(temperatures[i].x, temperatures[i].y, temperatures[i].size);
    pop();
  }
}


