const cart = [
    { name: "Laptop", price: 50000, quantity: 1 },
    { name: "Mouse", price: 500, quantity: 2 },
    { name: "Keyboard", price: 1500, quantity: 1 },
    { name: "Monitor", price: 15000, quantity: 1 }
];
const total = cart.reduce((acc,curr)=>{
    return acc+(curr.price*curr.quantity);
},0);
console.log(total);

// most expensive single item
cart.sort((a,b)=>a.price-b.price);
const expensiveItem = cart.findLast(num=>num);
console.log(expensiveItem);

