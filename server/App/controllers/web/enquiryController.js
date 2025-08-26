const enquiries = require("../../models/userEnquiry.model");

let enquiryInsert =(req,res)=>{
    let {name,email,phone,message} = req.body;
    let enquiry =  new enquiries({
        name,email,phone,message  //they are same name so no need to write like name:name,phone:phone etc
    });
    enquiry.save().then(()=>{
        res.send({
            status:1,
            message:"Enquiry submitted successfully"
        })
    }).catch((err)=>{
        res.send({
            status:0,
            message:"Error submitting enquiry",
            error:err
        })
    })
}

let enquiryList = async(req,res)=>{
      let enquiry = await enquiries.find()
      res.send({
        status:1,
        data:enquiry
      })
}

let deleteEnquiry = async(req,res)=>{
    let id = req.params.id; 
    let enquiry = await enquiries.deleteOne({_id:id})
    res.send({
      status:1,
      message:"Enquiry deleted successfully",
      data:enquiry
    })
}

let updateEnquiry = async(req,res)=>{
    let id = req.params.id; 
    let enquiry = await enquiries.findOne({_id:id})
    res.send({
      status:1,
      message:"Enquiry data collected successfully",
      data:enquiry
    })
}

let enquiryUpdate=async(req,res)=>{
    let id = req.params.id; 
    let {name,email,phone,message} = req.body;
    let updateData = {name,email,phone,message};
    let enquiry = await enquiries.updateOne({_id:id},updateData)
    res.send({
      status:1,
      message:"Enquiry updated successfully",
      data:enquiry
    })
}
module.exports = {enquiryInsert,enquiryList,deleteEnquiry,updateEnquiry,enquiryUpdate};