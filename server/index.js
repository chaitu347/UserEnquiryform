let express = require('express');
let cors = require('cors');
let mongoose = require('mongoose');
const enquiryRouter = require('./App/routes/web/enquiryRoutes');
require("dotenv").config();
let app = express();
app.use(cors());
app.use(express.json());


app.use("/web/enquiries", enquiryRouter);


mongoose.connect(process.env.Database_URL).then(()=>{
    console.log("Connected to DB");
    app.listen(process.env.PORT || 3000,()=>{
        console.log(`Server started at port ${process.env.PORT}`);
    });
}).catch((err)=>{
    console.log("Error connecting to DB", err);
});
