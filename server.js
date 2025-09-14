require('dotenv').config();         // ① Load variables from .env into process.env
const express = require('express'); // ② Import Express web framework
const mongoose = require('mongoose');// ③ Import Mongoose for MongoDB connection
const cors = require('cors');        // ④ Import CORS so frontend can talk to backend

const app = express();               // ⑤ Create an Express application object
const PORT = process.env.PORT || 5000; // ⑥ Read PORT from .env or default to 5000

app.use(cors());                     // ⑦ Enable CORS for all routes
app.use(express.json());              // ⑧ Parse incoming JSON request bodies

// ⑨ A simple test route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// ⑩ Connect to MongoDB using our environment variable
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));


// ⑪ Start the server and listen on the chosen port
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));