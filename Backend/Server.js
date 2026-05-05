const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection (Customized for your goal)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Yadhav's DB Connected!"))
  .catch(err => console.log(err));

app.get('/', (req, res) => {
  res.send("FSD Tutorial - Yadhav's Version is Running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));