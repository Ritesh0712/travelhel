const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));

app.use('/users', require('./routes/users'));


app.use('/users', require('./routes/users'));
app.use('/guides', require('./routes/guides'));
app.use('/bookings', require('./routes/bookings'));
app.use('/reviews', require('./routes/reviews'));
app.use('/products', require('./routes/products'));
app.use('/payments', require('./routes/payments'));



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
