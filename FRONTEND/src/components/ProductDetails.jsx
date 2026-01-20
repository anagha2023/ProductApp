// import React from 'react'

// const ProductDetails = () => {
//   return (
//     <div>

//     </div>
//   )
// }

// export default ProductDetails
import {
  Table,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ProductDetails = () => {
  var [products, setproducts] = useState([]);
  var baseurl = import.meta.env.VITE_API_BASE_URL;
  var location = useLocation();
  var navigate = useNavigate();
  console.log("loc", location.state);
  useEffect(() => {
    axios
      .get(`${baseurl}/p`)
      .then((res) => {
        setproducts(res.data);
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  const updatePro = (pro) => {
    console.log(pro);
    navigate("/admin", { state: { pro } });
  };
  const deletePro = (id) => {
    axios.delete(`${baseurl}/p/${id}`).then((res) => {
      alert(res.data.message);
      window.location.reload();
    });
  };
  return (
    <div>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Product Name</strong>
              </TableCell>
              <TableCell>
                <strong>Product Price</strong>
              </TableCell>
              <TableCell>
                <strong>Product Stock</strong>
              </TableCell>
              <TableCell>
                <strong>Actions</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((val, i) => {
              return (
                <TableRow>
                  <TableCell>{val.pname}</TableCell>
                  <TableCell>{val.price}</TableCell>
                  <TableCell>{val.stock}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      onClick={() => {
                        updatePro(val);
                      }}
                    >
                      UPDATE
                    </Button>
                    {/* <Button variant='contained'>Update</Button>&nbsp;&nbsp; */}
                    &nbsp;&nbsp;
                    <Button
                      variant="contained"
                      onClick={() => {
                        deletePro(val._id);
                      }}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ProductDetails;
