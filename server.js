const express = require("express");
const path = require("path");

const app = express();


// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// Public Folder
app.use(express.static(path.join(__dirname, "public")));


// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Routes
const routes = require("./routes");

app.use("/", routes);


// Server
const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});