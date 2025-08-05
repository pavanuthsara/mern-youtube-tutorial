import express from 'express';
import dotenv from 'dotenv';

// dotenv.config();
const app = express();

//API
app.get('/test', (req, res)=> {
    res.send("Hello world");
});

//debugging purpose
const result = dotenv.config();
if (result.error) {
  console.error('Error loading .env file:', result.error);
}

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
})