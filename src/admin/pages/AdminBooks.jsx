import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { Button, Card } from "flowbite-react";
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { getAllAdminBooksAPI, getUsersAPI } from "../../services/allAPIs";

function AdminBooks() {
  const [token, setToken] = useState("");
  const [adminBooks, setAdminBooks] = useState([]);
  const [adminUsers, setAdminUsers] = useState([]);

   useEffect(() => {
    setToken(sessionStorage.getItem("token"));
  }, []);

  const hanadleAdminAllBooks = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const response = await getAllAdminBooksAPI(reqHeader);
      console.log(response);
      setAdminBooks(response.data);
    } catch (err) {
      console.log("Error" + err);
    }
  };
console.log(adminBooks);

const hanadleAdminAllUsers = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const response = await getUsersAPI(reqHeader);
      // console.log(response);
      setAdminUsers(response.data);
    } catch (err) {
      console.log("User Error" + err);
    }
  };
console.log(adminUsers);

 

  useEffect(() => {
    hanadleAdminAllBooks();
  }, [token]);

   useEffect(() => {
    hanadleAdminAllUsers();
  }, [token]);

  return (
    <div>
      <div>
        <AdminHeader />
        <section>
          <div className="flex">
            <div className="w-64">
              <AdminSideBar />
            </div>
            <div className="w-3/4">
              <div>
                <h1 className="text-center text-2xl my-5"> All books</h1>
                <div className="ps-10">
                  <Tabs aria-label="Full width tabs" variant="fullWidth">
                    <TabItem active title="BookList" icon={HiUserCircle}>
                      <div class="flex flex-wrap ">
                        {adminBooks ? adminBooks.map(item=>(
                          <div className="basis-2xs">
                          <Card className="w-50 m-5 !bg-amber-50">
                            {item.imageUrl?<img
                              src={item.imageUrl}
                              width={"150px"}
                              alt=""
                            />:<img
                              src="https://cdn-icons-png.flaticon.com/512/8832/8832880.png"
                              width={"150px"}
                              alt=""
                            />}
                            <h5 className=" font-bold tracking-tight text-gray-900">
                              {item.title}
                              
                            </h5>
                            <p>{item.language}</p>
                           
                            <p className="text-green-600"> MRP: <del className="text-red-500">{item.price} </del>{item.dprice}</p>
                          </Card>
                        </div>
                        )) :"No Books"}
                    
                      </div>
                    </TabItem>
                    <TabItem title="Users" icon={MdDashboard}>
                      <div class="flex flex-wrap ">
                       {
                        adminUsers?  adminUsers.map((item)=>(
                          <div class="basis-2xs">
                          <Card className="flex justify-evenly w-72 m-5 !bg-amber-50">
                            <div className="basis-4xs">
                              <p>ID : {item._id}</p>
                              {item.profile?
                              <img
                                src={item.profile}
                                className="rounded-full"
                                width={"50px"}
                                alt={item.username}
                              />:<img
                                src="https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
                                className="rounded-full"
                                width={"50px"}
                                alt={item.username}
                              />}
                            </div>
                            <div className="basis-4xs">
                              <h5 className=" font-bold tracking-tight text-gray-900">
                                {item.username}
                              </h5>
                              <h6>{item.email}</h6>
                            </div>
                          </Card>
                        </div> 
                        )): 'No users'
                       }
                     
                      </div>
                    </TabItem>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminBooks;
