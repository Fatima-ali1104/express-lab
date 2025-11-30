const express = require("express") //importing express package
const send = require("send")
const app = express() // creates an express application
app.use(express.static('public')) // serves all static files from public folder










// Routes go here:












app.listen(3000,()=>{
    console.log('App is running on port 3000')
}) // app will be waiting for requests on port 3000


//Create 3 routes
//Your app should respond to these routes:

//GET / ➤ Respond with an HTML page containing a short paragraph about who you are and a link to /about.
app.get('/about' , (req,res)=>{
        res.sendFile(__dirname + '/views/about.html');

});
//GET /about ➤ Respond with an HTML page that includes a longer description about yourself, a list of the technologies you know, your education, and what jobs you hope to get.

//GET /test ➤ Respond with a short message like <p>Success!</p>

