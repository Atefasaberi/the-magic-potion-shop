
let playerName = prompt("Welcome to the Magic Potion Shop! What's your name?");
let playerAge = parseInt(prompt("How old are you?"));
while(isNaN(playerAge)) { 
    playerAge = parseInt(prompt("Please enter a valid number for your age:"));
}
let favoriteElement = prompt("What's your favorite element? (fire, water, earth, air)").toLowerCase();

alert(`Welcome ${playerName}! At ${playerAge}, you're just the right age to master the powers of ${favoriteElement}!`);


let potions = ['Healing Potion', 'Mana Elixir', 'Invisibility Draft', 'Fire Resistance'];

let potionStock = {
    'Healing Potion': { quantity: 5, price: 10 },
    'Mana Elixir': { quantity: 3, price: 15 },
    'Invisibility Draft': { quantity: 2, price: 25 },
    'Fire Resistance': { quantity: 4, price: 20 }
};

let gold = 0;
let brewedPotionsCount = 0;
let helpedCustomers = 0;


for (let customer = 1; customer <= 3; customer++) {
    let takeOrder = prompt(`Customer ${customer} is here! Take their order? (yes/no)`).toLowerCase();
    if (takeOrder === "yes") {
        helpedCustomers++;
        
        let menu = potions.map((potion, index) => `${index+1}. ${potion} - ${potionStock[potion].price} gold`).join("\n");
        alert(`Potion Menu:\n${menu}`);

        let potionChoice = prompt("Which potion would the customer like?").toLowerCase();

        
        let selectedPotion = potions.find(p => p.toLowerCase() === potionChoice);

        if (selectedPotion) {
            if (potionStock[selectedPotion].quantity > 0) {
                potionStock[selectedPotion].quantity--;
                gold += potionStock[selectedPotion].price;
                alert(`Sold 1 ${selectedPotion}! You earned ${potionStock[selectedPotion].price} gold.`);
            } else {
                alert(`Sorry, ${selectedPotion} is out of stock!`);
            }
        } else {
            alert("Sorry, we don't have that potion.");
        }
    } else {
        alert("You skipped this customer.");
    }
}


function brewPotion(potionName, amount) {
    let potion = potions.find(p => p.toLowerCase() === potionName.toLowerCase());
    if (potion) {
        potionStock[potion].quantity += amount;
        brewedPotionsCount += amount;
        alert(`You brewed ${amount} ${potion}(s). Total in stock: ${potionStock[potion].quantity}`);
    } else {
        alert("Invalid potion name!");
    }
}

let brewTimes = 0;
while (brewTimes < 3) {
    let brew = prompt("Do you want to brew a potion? (yes/no)").toLowerCase();
    if (brew === "yes") {
        let potionName = prompt("Enter the potion name to brew:").toLowerCase();
        let amount = parseInt(prompt("How many do you want to brew?"));
        while(isNaN(amount) || amount <= 0) {
            amount = parseInt(prompt("Please enter a valid number greater than 0:"));
        }
        brewPotion(potionName, amount);
        brewTimes++;
    } else {
        break;
    }
let stockReport = Object.entries(potionStock).map(([potion, info]) => `${potion}: ${info.quantity} left`).join("\n");

alert(`End of Day Report:
${stockReport}
Total gold earned: ${gold}
Great job, ${playerName}! You brewed ${brewedPotionsCount} potions and helped ${helpedCustomers} customers today!`);