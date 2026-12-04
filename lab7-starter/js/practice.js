// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
//Shows a message with the name, city, and number of visits to the page.

const name = "Avery";
const city = "Toronto";

let visits = 0;

visits = visits + 1;

show (`Hello, ${name} from ${city}. You have visited this page ${visits} time(s).`);

// Task 2: Function and if (ticketLabel)
//Shows a message with the ticket label based on the age of the user.

function ticketLabel(age){
  if (age < 12){
    return "Child";
  } else if (age < 65){
    return "Adult";
  } else {
    return "Senior";
  }
}

show(`You are a(n) ${ticketLabel(8)}.`);
show(`You are a(n) ${ticketLabel(30)}.`);
show(`You are a(n) ${ticketLabel(70)}.`);

// Task 3: Array of places
//Shows a message with the number of places visited, the last place visited, and a list of all places visited.

const places = [
  {id: 1, name: "Toronto", country: "Canada"},
  {id: 2, name: "New York", country: "USA"},
  {id: 3, name: "London", country: "UK"},
  {id: 4, name: "Sydney", country: "Australia"},
  {id: 5, name: "Tokyo", country: "Japan"}
];

show (`I have visited ${places.length} places`);
show (`The last place I visited was ${places[4].name}, ${places[4].country}.`);

for (const place of places){
  show (`I have visited ${place.name}, ${place.country}.`);
}

// Task 4: Array of objects
//Shows a list of menu items with their title, category, and price.
const menu = [
  {id: 1, title: "Latte", category: "Drinks", price: 4},
  {id: 2, title: "Tea", category: "Drinks", price: 3},
  {id: 3, title: "Cookie", category: "Snacks", price: 3},
  {id: 4, title: "Croissant", category: "Snacks", price: 5},
];

for (const item of menu){
  show (`${item.title} (${item.category}): $${item.price}`);
}

// Task 5: Function with a loop (totalPrice)
//Shows a message with the total price of all menu items.
function totalPrice(items){
  let total = 0;

  for (const item of items){
    total = total + item.price;
  }
  return total;
}
show (`The total price of the menu items is $${totalPrice(menu)}.`);
