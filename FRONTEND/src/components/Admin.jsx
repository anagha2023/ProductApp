// import React, { useState } from 'react';
import {
  Box,
  Button,
  FormControlLabel,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Admin = () => {
  var baseurl=import.meta.env.VITE_API_BASE_URL;
  var navigate=useNavigate();
  var location = useLocation()
  console.log("loc",location.state)
  const [input, setProductdata] = useState({
    pname: '',
    price: '',
    description: '',
    stock: '',
    image :[]
  });
  useEffect(()=>{
  // var {pro} = location.state
  const { pro } = location.state || {};
if(location.state !== null){
  setProductdata({
    pname:pro.pname || "",
    price:pro.price  || "",
    stock:pro.stock || "",
    description:pro.description || "",
    image:[]
  })
}    
    },[])


  const inputHandler = (e) => {
    setProductdata({...input,[e.target.name]:e.target.value})
    console.log(input)
  };

  // const handleToggle = () => {
  //   setInput((prev) => ({ ...prev, available: !prev.available }));
  // };
  // test


const submithandler = () => {
  const formData = new FormData();
  formData.append('pname', input.pname);
  formData.append('price', input.price);
  formData.append('stock', input.stock);
  formData.append('description', input.description);

  input.image.forEach((file) => {
    formData.append('image', file);
  });
 if (location.state!==null){
  var id =location.state.pro._id
  axios.put(`${baseurl}/p/${id}`,formData)
  .then((res)=>{
    alert(res.data.message)
    navigate("/pd")
  })
 }else{
  axios
    .post(`${baseurl}/p`, formData)
    .then((res) => {
      console.log(res.data);
      alert(res.data.message)
      navigate('/product')
    })  
    .catch((err) => {
      console.log(err);  
    });
 }
 
  // axios
  //   .post(`${baseurl}/p`, formData)
  //   .then((res) => {
  //     console.log(res.data);
  //     alert(res.data.message)
  //     navigate('/product')
  //   })  
  //   .catch((err) => {
  //     console.log(err);  
  //   });
};
  return (
  
 
    <Box
      sx={{
        maxWidth: 500,
        mx: 'auto',
        padding: 4,
        backgroundColor: '#fdfdfd',
        borderRadius: 3,
        marginTop: 8,
        boxShadow: 4,
      }}
    >
      <Typography variant='h4' gutterBottom align='center'>
        <b>Add Product</b>
      </Typography>

      <form>
        <TextField
          fullWidth
          label='Product Name'
          variant='outlined'
          margin='normal'
          name='pname'
          value={input.pname}
          onChange={inputHandler}
          required
        />

        <TextField
          fullWidth
          label='Price'
          type='number'
          variant='outlined'
          margin='normal'
          name='price'
          value={input.price}
          onChange={inputHandler}
          required
        />

        <TextField
          fullWidth
          label='Description'
          variant='outlined'
          margin='normal'
          name='description'
          value={input.description}
          onChange={inputHandler}
          multiline
          rows={3}
        />

        <TextField
          fullWidth
          label='Stock'
          type='number'
          variant='outlined'
          margin='normal'
          name='stock'
          value={input.stock}
          onChange={inputHandler}
          required
        />
        <FormControlLabel
          control={
            <Switch
             color='warning'
            />
          }
          label='Available'
          sx={{ color: 'black', mt: 1 }}
        />
        <Button variant='outlined' component="label">
          Upload Images
          <input type='file'
          hidden
          multiple
          accept='image/*'
          onChange={(e)=>{
            setProductdata({...input,
              image:Array.from(e.target.files)
            })
          }}
          />
        </Button>

        

        <Button
          fullWidth
   
          variant='contained'
          color='secondary'
          sx={{ mt: 3 }}
          onClick={submithandler}
        >
          Submit
        </Button>
        <br /><br />
      <Button variant="contained">
    <Link to="/pd" style={{ textDecoration: "none", color: "white" }}>
      Product Details
    </Link>
  </Button>
      </form>
    </Box>
  )
}

export default Admin
