/**
 * Seakrak cafe
 * Ahmed Ameen
 *
 * 
 *
 * 
 * 
 */
const coffee = {
  name: "coffee",
  x: 170,
  y: 400,
  size: 160,
  fill: "#8f3e0000",
};

const tea = {
  name: "tea",
  x: 330,
  y: 340,
  size: 80,
  fill: "#fff56500",

};

const caramel = {
  name: "caramel",
  x: 300,
  y: 430,
  size: 40,
  fill: "#f6830000",
};

const hazelnut = {
  name: "hazelnut",
  x: 350,
  y: 430,
  size: 40,
  fill: "#e7ff7100",
};

const ice = {
  name: "ice",
  x: 30,
  y: 530,
  size: 50,
  fill: "#88d3ff00",
};

const hot = {
  name: "hot",
  x: 90,
  y: 550,
  size: 55,
  fill: "#ff000000",
};

const cow = {
  name: "cow milk",
  x: 255,
  y: 500,
  size: 75,
  fill: "#8d000000"

};
const oat = {
  name: "oat milk",
  x: 345,
  y: 500,
  size: 60,
  fill: "#df000000"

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
  fill: "#ffa3f900",
  name: "omar",
};
// all the necessary consts to make the drinks
drinks = [coffee, tea];
syrups = [caramel, hazelnut];
temperatures = [ice, hot];
milks = [cow, oat];
customers = [customer];

//these variables check if its the correct order the customer wants
let order = undefined
let correctDrink
let correctSyrup
let correctTemp;
let correctMilk;

// the images
let bg = undefined;
let table
let esp
let dairyJuice
let cashier
let teaa
let temps
let flavour
let customer1

//the sounds
let bell
let coffeePour
let syrupSplat
let milkPour

//json files
// let orderData

// digit variables
let money = 154;
let count = 0


//these variables handle time
let drinkTimer = undefined;
let timer = false;

//this one checks if you selected coffee or tea, if not you wont be able to choose anything else
// you have to start with either the 2
let brewed = false;

//this one tracks the seconds for ordering (it takes 5 seconds)
const orderDisplayDuration = 5000;
let orderDisplayStartedAt = 0;

//this one tracks the seconds for a pozitive response
const orderPozResDuration = 3000;
let orderPozResStartedAt = 0;
let showingPositiveResponse = false;

//this one tracks the seconds for a negative response
const orderNegResDuration = 3000;
let orderNegResStartedAt = 0;
let showingNegativeResponse = false;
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

}
function generateCustomerOrder() {
  // This generates the order in real text so you can see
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
  // this generates a good response if you get the order right
  push();
  fill("#ffffff");
  stroke("#f49600");
  strokeWeight(3);
  rect(box.x, box.y, box.width, box.height, 25);
  noStroke();
  textSize(23);
  fill("#f5dc00f4");
  text(
    `thanks dumass`,
    box.x + 18,
    box.y + 20,
    box.width - 36
  );
  pop();
}
function generateNegativeResponse() {
  // this generates a bad response if you get the order wrong
  push();
  fill("#ffffff");
  stroke("#f49600");
  strokeWeight(3);
  rect(box.x, box.y, box.width, box.height, 25);
  noStroke();
  textSize(20);
  fill("#f5dc00f4");
  text(
    `not my order dumass, my order was ${order.drink} with\n${order.syrup}, ${order.milk}, and\n${order.temperature}`,
    box.x + 18,
    box.y + 20,
    box.width - 36
  );
  pop();
}

function events() {
  //i wanna do events here
  if (count = 5) {

  }
}
async function preload() {

  //load data
  // orderData = await loadJSON("assets/data/customOrders.json");

  //load the sounds
  coffeePour = await loadSound('assets/sounds/drink.wav');
  bell = await loadSound('assets/sounds/bell.mp3');
  milkPour = await loadSound('assets/sounds/milk.wav');
  syrupSplat = await loadSound('assets/sounds/syrup.mp3');

}
async function setup() {
  // Create the canvas
  createCanvas(800, 600);

  //load the images
  bg = loadImage('assets/images/cafeBG.png');
  table = loadImage('assets/images/table.png')
  esp = loadImage('assets/images/esp.png')
  dairyJuice = loadImage('assets/images/milks.png')
  cashier = loadImage('assets/images/cashier.png')
  teaa = loadImage('assets/images/tea.png')
  temps = loadImage('assets/images/temp.png')
  flavour = loadImage('assets/images/syrups.png')
  customer1 = loadImage('assets/images/customer1.png')


  await preload();


  // CREATE THE BALL
  generateOrder();
}

function draw() {
  // add background and the money and customer counts
  background(bg);
  textSize(30)
  stroke("#592401")
  fill("#fffb00")
  text("Money: " + money, 10, 35)
  stroke("#fffb00")
  strokeWeight(3)
  fill("#592401")
  textSize(20)
  text("Customers: " + count, 10, 65)


  // orderName = random(orderData.custom) + " "

  // this shows you what you pressed on display
  drawHandInventory()


  // this shows the art i drew in real time, though they dont interact
  drawCustomer();
  image(customer1, 0, 0);
  image(table, 0, 0);
  image(teaa, 0, 0);
  image(esp, 0, 0);
  image(cashier, 0, 0);
  image(temps, 0, 0);
  image(flavour, 0, 0);
  image(dairyJuice, 0, 0);
  drawDrinks();
  drawSyrups();
  drawtemperature();
  drawMilk();

  // when the millis is activated, it displays a message for 3 seconds than dissappears
  if (showingNegativeResponse) {
    if (millis() - orderNegResStartedAt < orderNegResDuration) {
      generateNegativeResponse();
    }
    else {
      showingNegativeResponse = false;
      hand.drink = undefined;
      hand.syrup = undefined;
      hand.temperature = undefined;
      hand.milk = undefined;
    }
  }
  // when the millis is activated, it displays a message for 3 seconds than dissappears
  if (showingPositiveResponse) {
    if (millis() - orderPozResStartedAt < orderPozResDuration) {
      generatePositiveResponse();
    }
    else {
      showingPositiveResponse = false;
      hand.drink = undefined;
      hand.syrup = undefined;
      hand.temperature = undefined;
      hand.milk = undefined;
      generateOrder();
    }
  }
  // when the millis is activated, it displays a message for 5 seconds than dissappears
  else if (millis() - orderDisplayStartedAt < orderDisplayDuration) {
    generateCustomerOrder();
  }


  // if clicked on (drinks) meaning either coffee or tea, you wait 5 seconds before being able to press anything else
  // also you cant begin preapring a drink without either beginning with coffee or tea
  if (timer) {
    textSize(50)
    fill("#2b6800")
    stroke("#fcde65")
    text(drinkTimer, 220, 300);
    if (frameCount % 60 == 0 && drinkTimer > 0) {
      drinkTimer--;
    }
    if (drinkTimer == 0) {
      brewed = true
      drinkTimer = undefined;
      timer = false;
      console.log(brewed)
    }
  }
}



function mousePressed() {
  //this presses the ingredients and puts it in your hand
  selectIngredient()

  //this gives the customer the order and makes sure its the right one
  selectCustomer()
}
function selectIngredient() {
  // selects the ingredient in which you pressed
  for (let drinkChoice of drinks) {
    if (checkOverlap(drinkChoice)) {
      //this activates the 5 second timer before making the drinks
      if (brewed !== true) {
        drinkTimer = 5
        timer = true
        hand.drink = drinkChoice.name
        coffeePour.play();
      }
      // because it is very complicated, when u get the order wrong the you will be able to select coffe or tea
      // without the delay this time
      if (brewed) {
        hand.drink = drinkChoice.name
      }
    }
  };

  for (let syru of syrups) {
    // selects the ingredient in which you pressed
    if (checkOverlap(syru)) {
      if (brewed) {
        console.log(brewed)
        console.log(syru.name)
        hand.syrup = syru.name
        syrupSplat.play();
      }

    };
  }

  for (let temp of temperatures) {
    // selects the ingredient in which you pressed
    if (checkOverlap(temp)) {
      if (brewed) {
        console.log(temp.name)
        hand.temperature = temp.name
      }
    }
  }

  for (let milk of milks) {
    // selects the ingredient in which you pressed
    if (checkOverlap(milk)) {
      if (brewed) {
        console.log(milk.name)
        hand.milk = milk.name
        milkPour.play();
      }
    }
  }
}

function selectCustomer() {
  // checks if the customer order is the same one as the one the ones you selected
  // and activates either the positive or negative response from the customer
  if (checkOverlap(customer) && !showingPositiveResponse && !showingNegativeResponse) {

    // if (hand.drink === undefined || hand.syrup === undefined || hand.milk === undefined || hand.temperature === undefined) {
    //   console.log("Please finish ingredients first!")
    //   orderNegResStartedAt = millis();
    //   showingNegativeResponse = true;
    //   money -= floor(random(20))
    // }

    //checks if the customer order is the same one as the one the ones you selected
    if (hand.drink === order.drink && hand.syrup === order.syrup && hand.milk === order.milk && hand.temperature === order.temperature) {
      console.log("Thanks for selecting the right order, have a good day!")
      orderPozResStartedAt = millis();
      showingPositiveResponse = true;
      brewed = false
      money += floor(random(20))
      count += 1
      bell.play();
      console.log(count)
    }
    else {
      // orderPozResStartedAt = millis();
      // generatePositiveResponse();
      orderNegResStartedAt = millis();
      showingNegativeResponse = true;
      money -= floor(random(20))
      console.log("not my order")
    }
  }
}

// checks overlap
function checkOverlap(element) {
  const d = dist(mouseX, mouseY, element.x, element.y);
  const overlap = (d < element.size / 2);

  return overlap;
}


// all the draw functions here, the circles, the orders, the text bubble etc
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

function drawHandInventory() {
  textSize(35)
  fill("#6d3100")
  strokeWeight(7)
  stroke("#ff7d2c")
  text(hand.drink, 30, 160)
  fill("#ffeb55")
  stroke("#ff4242")
  text(hand.syrup, 30, 200)
  fill("#ff1e1e")
  stroke("#00e9f9")
  text(hand.temperature, 30, 280)
  fill("#fffb00")
  stroke("#592401")
  text(hand.milk, 30, 240)
}


