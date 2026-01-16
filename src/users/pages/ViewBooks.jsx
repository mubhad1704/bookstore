import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import BookStoreFooter from "../../components/BookStoreFooter";
import { Button } from "flowbite-react";
import { paymentAPI, viewBookAPI } from "../../services/allAPIs";
import { useParams } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";

function ViewBooks() {
  const [token, setToken] = useState("");
  const [viewBook, setViewBook] = useState([]);
  const params = useParams();
  const { id } = params;

  useEffect(() => {
    setToken(sessionStorage.getItem("token"));
  }, []);

  const handleViewBook = async () => {
    console.log(token);

    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const response = await viewBookAPI(id, reqHeader);
      console.log(response);

      setViewBook(response.data);
    } catch (err) {
      console.log("Error" + err);
    }
  };
  const handlePayment = async () => {
    // alert("Payment");
    console.log(viewBook);

    const stripe = await loadStripe(
      "pk_test_51SplwyLeaYsKY6SRnEEvLHpzoz5dO7EmkBZZNDpvc3ntTNeXjExzALjYVV3JcFZRQ69V8A6WVfo7uMvL6URS371700gT0JBrhr"
    );
    console.log(stripe);
    // API call
    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    const reqBody = {
      bookDetails: viewBook
    }
    try{
      const response = await paymentAPI(reqBody,reqHeader)
      console.log(response);
      const url = response.data.session.url
      // console.log(url);
      window.location.href = url
    }
    catch(err){
      console.log("Error:"+err);
      
    }
  };

  // console.log(viewBook);

  useEffect(() => {
    handleViewBook();
  }, [token]);

  return (
    <div>
      <Header />
      {viewBook ? (
        <div className="flex justify-evenly flex-wrap p-20">
          <div className="w-1/3">
            <img src={viewBook.imageUrl} alt={viewBook.title} />
          </div>

          <div className="w-2/3">
            <h1>Title: {viewBook.title}</h1>
            <h3>Author: {viewBook.author}</h3>
            <h4>Price: ₹{viewBook.price}</h4>

            <p>Description: {viewBook.abstract}</p>

            <div className="flex gap-3 mt-4">
              <Button>Back</Button>
              <Button onClick={handlePayment}>Buy</Button>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center mt-10">Book not found</p>
      )}

      <BookStoreFooter />
    </div>
  );
}

export default ViewBooks;
