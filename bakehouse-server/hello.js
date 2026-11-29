// hello.js the first program run by node

const shopName = 'Corner Bakehouse';
console.log(`Hello from ${shopName}!`);

const bakes = ['Scones', 'Sourdough', 'Brownies'];
for (const bake of bakes) {
    console.log(`Baked today: ${bake}`)
}

//document.querySelector('h1').textContent = shopName;