// Load the Express package from node modules
import express from 'express';

//create the application and chose a port
const app = express();
const port = 3000;

// The bakes for sale: one object for each bake, like rows in a table.
const bakes = [
    {
        id: 1,
        name: 'Scone',
        price: 2.5,
        description: 'Light and golden, baked everyday',
        image: 'scone.jpg',
    },
    {
        id: 2,
        name: 'Sourdough',
        price: 4.5,
        description: 'A slow risen loaf',
        image: 'sourdough.jpg',
    },
    {
        id: 3,
        name: 'Brownie',
        price: 3,
        description: 'Rich chocolate squares',
        image: 'brownie.jpg',
    },
];

// Wrap some content in a complete html page that uses bootstrap
function page(title, content) {
    return `<!DOCTYPE html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} | Corner Bakehouse</title>
        <link rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
        integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX"
        crossorigin="anonymous">
    </head>
        <body>
            <main class="container py-4">
                ${content}
            </main>
        </body>
    </html>`;
}



// write a line in the terminal for every request
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Send any file in the public folder that a browser asks for.
app.use(express.static('public'));

// The list of bakes
app.get('/bakes', (req, res) => {
    let list = '';
    for (const bake of bakes) {
        list += `
            <li><a href="/bake?id=${bake.id}">${bake.name}</a></li>`;
    }
    res.send(page('Our bakes', `
        <h1>Our bakes</h1>
        <ul>${list}</ul>`));
});

// One bake, chosen by ID in the query string
app.get('/bake', (req, res) => {
    const id = Number(req.query.id);
    const bake = bakes.find((item) => item.id === id );
    res.send(page(bake.name, `
        <h1>${bake.name}</h1>
        <img src="images/${bake.name}.jpg" alt="${bake.name}"
            class="img-fluid rounded mb-3" width="480">
        <p>${bake.description}</p>
        <p>Price: ${bake.price.toFixed(2)} euro </p>     
        <p><a href="/bakes"> See all our bakes.</p>`));
}) 

// start listening for requests on the port
app.listen(port, (error) => {
    if(error) {
        console.log(`The server could start: ${error.message}`);
        return;
    }
    console.log(`Corner Bakehouse is running at http://localhost:${port}`);
});




