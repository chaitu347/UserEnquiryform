let express = require('express');
const { enquiryInsert, enquiryList, deleteEnquiry, updateEnquiry, enquiryUpdate } = require('../../controllers/web/enquiryController');



let enquiryRouter = express.Router();

enquiryRouter.post("/insert", enquiryInsert);
enquiryRouter.get("/list", enquiryList);
enquiryRouter.delete("/delete/:id", deleteEnquiry);
enquiryRouter.get("/get/:id", updateEnquiry);
enquiryRouter.put("/update/:id", enquiryUpdate);

module.exports = enquiryRouter;