import React, { useEffect, useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';


function EnquiryList({refreshtrigger,setData}) {
  const [enquiryList, setEnquiryList] = useState([]);
  
  let getList = () => {
    axios.get('http://localhost:8000/web/enquiries/list')
      .then((res) => {
        return res.data;
      }).then((finaldata) => {
        setEnquiryList(finaldata.data);
      }).catch((err) => {
        console.log(err);
      })
  }
  
  useEffect(() => {
    getList();
  }, [refreshtrigger])
  
  let deleterow = (id) => {
    if (window.confirm('Are you sure you want to delete this enquiry?')) {
      axios.delete(`http://localhost:8000/web/enquiries/delete/${id}`)
        .then((res) => {
          toast.success("Enquiry Deleted Successfully");
          getList();
        })
        .catch((err) => {
          console.log('Delete error:', err);
        })
    }
  }

  let updaterow = (id) => {
    axios.get(`http://localhost:8000/web/enquiries/get/${id}`)
      .then((res) => {
        let data = res.data;
        setData(data.data); //it will set the data in formData of EnquiryForm component
      })
  }  
  
  return (
    <div className='bg-gray-300 p-5'>
      <ToastContainer />
      <h1 className='font-bold text-xl pb-5'>EnquiryList</h1>
      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>Sr No</TableHeadCell>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>Message</TableHeadCell>
              <TableHeadCell>Edit</TableHeadCell>
              <TableHeadCell>Delete</TableHeadCell>
            </TableRow>
          </TableHead>
          <TableBody className="divide-y">
            {
              enquiryList.length >= 1 ?
                enquiryList.map((data, index) => {
                  return (
                    <TableRow key={data._id || index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                      <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                        {index + 1}
                      </TableCell>
                      <TableCell>{data.name}</TableCell>
                      <TableCell>{data.email}</TableCell>
                      <TableCell>{data.phone}</TableCell>
                      <TableCell>{data.message}</TableCell>
                      <TableCell>
                        <button 
                          onClick={() => updaterow(data._id)}
                          className='px-4 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-700 cursor-pointer transition-colors'
                        >
                          Edit
                        </button>
                      </TableCell>
                      <TableCell>
                        <button 
                          onClick={() => deleterow(data._id)} 
                          className='px-4 py-2 bg-red-600 rounded-lg text-white hover:bg-red-700 cursor-pointer transition-colors'
                        >
                          Delete
                        </button>
                      </TableCell>
                    </TableRow>
                  )
                })
                :
                <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                  <TableCell colSpan={7} className="whitespace-nowrap font-medium text-gray-900 dark:text-white text-center">
                    No Enquiries Found
                  </TableCell>
                </TableRow>
            }
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default EnquiryList