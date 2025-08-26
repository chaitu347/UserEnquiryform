import React from 'react'
import { Button, Textarea, Label, TextInput } from "flowbite-react";
import { useState } from 'react'; 
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';
import EnquiryList from '../EnquiryList/EnquiryList';

function EnquiryForm() {
  const [refresh, setRefresh] = useState(0);
    let saveEnquiry=(e)=>{
        e.preventDefault();

        if(formData._id){
          //update the enquiry  
          axios.put(`http://localhost:8000/web/enquiries/update/${formData._id}`,formData).then(()=>{
            toast.success("Enquiry Updated Successfully");
            //after submission the form will be empty
            setFormData({
              name: "",
              email: "",
              phone: "",
              message: "",
              _id:""
            })
            setRefresh((prev)=>prev+1);//it will increment the value of refresh by 1
            //whenever the value of refresh changes the EnquiryList component will re render
            //it is the main use of useState (important)
          }).catch((err)=>{
              console.log(err);
          })
        }else{
        axios.post('http://localhost:8000/web/enquiries/insert',formData).then(()=>{
          toast.success("Enquiry Submitted Successfully");
          //after submission the form will be empty
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
            
          })
          setRefresh((prev)=>prev+1);//it will increment the value of refresh by 1
          //whenever the value of refresh changes the EnquiryList component will re render
          //it is the main use of useState (important)
        }).catch((err)=>{
            console.log(err);
        })
      }
    }
    /* Below "value" is used whenever the data is updated it will be stored in formData then the value will be assigned to value*/
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        _id:"" 
    });
    let getvalue=(e)=>{
      let inputName = e.target.name;//it gives headings like name,email,phone,message as created as name = "name" , name="email" below
      let inputValue = e.target.value;//it give the value stored in name,email,phone,message etc
      let oldData ={...formData};
      oldData[inputName] = inputValue;  //at the index of name,email,phone,message the value will be stored and data will be always in the array form
      setFormData(oldData); //it will update the formData with oldData
    }

    
  return (
    <>
    <div className='bg-gray-300 p-5'>
      <ToastContainer />
      <h2 className='font-bold text-xl'>EnquiryForm</h2>
      <form action="" onSubmit={saveEnquiry}>
        <div className='py-3'>
           <Label htmlFor="name" id ="name">Your name</Label>
           <TextInput  type="text" name="name" value={formData.name} onChange={getvalue} placeholder="Enter your Name" required shadow />
        </div>
        <div className='py-3'>
           <Label htmlFor="email" id ="email">Your email</Label>
           <TextInput  type="text" name="email" value={formData.email}  onChange={getvalue} placeholder="Enter your email" required shadow />
        </div>
        <div className='py-3'>
           <Label htmlFor="phone" id ="phone">Your phone number</Label>
           <TextInput  type="text" name="phone" value={formData.phone} onChange={getvalue} placeholder="Enter your phone number" required shadow />
        </div> 
        <div className='py-3'>
            <Label htmlFor="message" id ="message">Your message</Label>
            <Textarea name="message" placeholder="Leave a comment..." value={formData.message} onChange={getvalue} required rows={4} />
        </div>
        <div className="py-3">
            <Button type="submit" className='w-[100%]'>{formData._id?"Update":"Submit"}</Button>
        </div>
        
      </form>
    </div>
    <EnquiryList refreshtrigger={refresh} setData={setFormData}/>
    </>
  )
}

export default EnquiryForm
