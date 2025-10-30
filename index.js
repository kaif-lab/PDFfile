const express = require("express");
const path = require("path");
const app = express();
const cors = require("cors")
const PORT = process.env.PORT || 7000
const bodyParser = require("body-parser");
app.use(express.static(path.join(__dirname, "")));
app.use(cors({ credentials: true, origin: true }));
app.use(bodyParser.json());
app.use(express.json());
require("./Mqtt/mqtt.model");
// const Tesseract = require('tesseract.js');

 
// Tesseract.recognize(
//   "https://thumbs.dreamstime.com/b/natural-gas-meter-close-up-focus-35503856.jpg",
//   'eng',
//   { logger: m => console.log(m) }
// ).then(({ data: { text } }) => {
//   console.log(text);
// })

app.listen(PORT,() => {
  console.log(`INTERFACE SERVER STARTED on ${PORT}`);
});
