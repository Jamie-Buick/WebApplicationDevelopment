// Load the Express package from node modules
import express from 'express';

//create the application and chose a port
const app = express();
const port = 3000;

// Send any file in the public folder that a browser asks for.
app.use(express.static('public'));

// start listening for requests on the port
app.listen(port, (error) => {
    if(error) {
        console.log(`The server could start: ${error.message}`);
        return;
    }
    console.log(`Corner Bakehouse is running at http://localhost:${port}`);
});




