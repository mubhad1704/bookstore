import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import BookStoreFooter from "../../components/BookStoreFooter";
import { Button } from "flowbite-react";
import { Card } from "flowbite-react";
import { Link } from "react-router-dom";
import { getAllBooksAPI } from "../../services/allAPIs";
import { useContext } from "react";
import { searchContext } from "../../context/SearchContextShare";
function AllBooks() {
// context
  const {searchKey, setSearchKey} = useContext(searchContext)
  console.log(searchKey);
  

  const [token, setToken] = useState("");
  const [allBooks, setAllBooks] = useState([]);
  const [tempBooks, setTempBooks] = useState([]);

  useEffect(() => {
    setToken(sessionStorage.getItem("token"));
  }, []);

  const getAllBooks = async (searchKey) => {
    try {
      const allToken = sessionStorage.getItem("token");
      // req Header
      const reqHeader = {
        Authorization: `Bearer ${allToken}`,
      };
      // api call
      const result = await getAllBooksAPI(searchKey,reqHeader);
      console.log(result);
      setAllBooks(result.data);
      setTempBooks(result.data)
    } catch (err) {
      console.log("Error" + err);
    }
  };
  // console.log(allBooks);

  useEffect(() => {
    getAllBooks(searchKey);
  }, [searchKey]);

  const handleFilter = (value) => {
    console.log(value);
    // console.log(tempBooks.filter(item=>(item.category)==value));
    setAllBooks(tempBooks.filter(item=>(item.category).toLowerCase().trim()==value.toLowerCase().trim() ))
  };

  return (
    <div>
      <Header />
      {token ? (
        <div>
          <h1 className="text-center mt-20 mb-5 text-4xl">Collections</h1>
          <section className="flex justify-center items-center">
            <input onChange={(e)=>setSearchKey(e.target.value)} type="text" placeholder="Search" />{" "}
            <Button className="!bg-amber-950">Search</Button>
          </section>
          <section className="p-20">
            <div class="flex ...">
              <div class="w-64 flex-none ...">
                <h1>Filters</h1>
                <div className="my-3">
                  <input
                    type="radio"
                    name="filter"
                    id=""
                    onClick={() => handleFilter("Literary Fiction")}
                  />
                  <label htmlFor="">Literary Fiction</label>
                </div>
                <div className="my-3">
                  <input
                    type="radio"
                    name="filter"
                    id=""
                    onClick={() => handleFilter("Philosophy")}
                  />
                  <label htmlFor="">Philosophy</label>
                </div>
                <div className="my-3">
                  <input
                    type="radio"
                    name="filter"
                    id=""
                    onClick={() => handleFilter("Thriller")}
                  />
                  <label htmlFor="">Thriller</label>
                </div>
                <div className="my-3">
                  <input
                    type="radio"
                    name="filter"
                    id=""
                    onClick={() => handleFilter("Romance")}
                  />
                  <label htmlFor="">Romance</label>
                </div>
                <div className="my-3">
                  <input
                    type="radio"
                    name="filter"
                    id=""
                    onClick={() => handleFilter("Horror")}
                  />
                  <label htmlFor="">Horror</label>
                </div>
                <div className="my-3">
                  <input
                    type="radio"
                    name="filter"
                    id=""
                    onClick={() => handleFilter("Auto/Biography")}
                  />
                  <label htmlFor="">Auto/Biography</label>
                </div>
                <div className="my-3">
                  <input
                    type="radio"
                    name="filter"
                    id=""
                    onClick={() => handleFilter("Self-Help")}
                  />
                  <label htmlFor="">Self-Help</label>
                </div>
                <div className="my-3">
                  <input
                    type="radio"
                    name="filter"
                    id=""
                    onClick={() => handleFilter("Politics")}
                  />
                  <label htmlFor="">Politics</label>
                </div>

                <div className="my-3">
                  <input
                    type="radio"
                    name="filter"
                    id=""
                    onClick={() => handleFilter("No-filter")}
                  />
                  <label htmlFor="">No-filter</label>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap justify-evenly items-center">
                  {allBooks.length > 0
                    ? allBooks.map((item) => (
                        <Link to={`/viewBook/${item._id}`}>
                          <Card
                            className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
                            imgAlt="Meaningful alt text for an image that is not purely decorative"
                            style={{
                              height: "450px",
                              backgroundColor: "wheat",
                            }}
                          >
                            <img
                              src={item.imageUrl}
                              style={{ height: "300px", width: "300px" }}
                              alt={item.title}
                            />
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                              {item.title}
                            </h5>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                              {item.abstract}
                            </p>
                          </Card>
                        </Link>
                      ))
                    : "No contents"}

                  {/* <Card
                    className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
                    imgAlt="Meaningful alt text for an image that is not purely decorative"
                    style={{
                      height: "450px",
                      backgroundColor: "wheat",
                    }}
                  >
                    <img
                      src="https://openclipart.org/image/2400px/svg_to_png/219894/antiFlash-icons-book.png"
                      style={{ height: "300px", width: "300px" }}
                      alt=""
                    />
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                      Noteworthy technology acquisitions 2021
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                      Here are the biggest enterprise technology acquisitions of
                      2021 so far, in reverse chronological order.
                    </p>
                  </Card>
                  <Card
                    className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
                    imgAlt="Meaningful alt text for an image that is not purely decorative"
                    style={{
                      height: "450px",
                      backgroundColor: "wheat",
                    }}
                  >
                    <img
                      src="https://openclipart.org/image/2400px/svg_to_png/219894/antiFlash-icons-book.png"
                      style={{ height: "300px", width: "300px" }}
                      alt=""
                    />
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                      Noteworthy technology acquisitions 2021
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                      Here are the biggest enterprise technology acquisitions of
                      2021 so far, in reverse chronological order.
                    </p>
                  </Card>
                  <Card
                    className="max-w-sm py-20 px-10 shadow-2xl border-0 m-10"
                    imgAlt="Meaningful alt text for an image that is not purely decorative"
                    style={{
                      height: "450px",
                      backgroundColor: "wheat",
                    }}
                  >
                    <img
                      src="https://openclipart.org/image/2400px/svg_to_png/219894/antiFlash-icons-book.png"
                      style={{ height: "300px", width: "300px" }}
                      alt=""
                    />
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                      Noteworthy technology acquisitions 2021
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                      Here are the biggest enterprise technology acquisitions of
                      2021 so far, in reverse chronological order.
                    </p>
                  </Card> */}
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center m-5 p-5">
          <img
            width="300px"
            src="https://cdn-icons-png.freepik.com/512/14661/14661300.png"
            alt=""
          />
          <p className="text-2xl font-bold mt-5"> Please login to continue</p>
        </div>
      )}

      <BookStoreFooter />
    </div>
  );
}

export default AllBooks;
