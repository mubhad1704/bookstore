import React from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSideBar from "../components/AdminSideBar";
import { Button, Card } from "flowbite-react";
import { useState } from "react";
import { useEffect } from "react";
import { getAdminAPI, updateAdminAPI } from "../../services/allAPIs";
import { serverURL } from "../../services/serverURL";
function AdminSettings() {
  const [token, setToken] = useState("");

  useEffect(() => {
    setToken(sessionStorage.getItem("token"));
  }, []);

  const [preview, setPreview] = useState("");
  const [adminDetails, setAdminDetails] = useState({});

  const getAdmin = async () => {
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const response = await getAdminAPI(reqHeader);
      console.log(response);
      setAdminDetails(response.data);
    } catch (err) {
      console.log("Error: " + err);
    }
  };
  console.log(adminDetails);

  useEffect(() => {
    getAdmin();
  }, [token]);

  const handleUpdate = async () => {
    console.log(adminDetails);
    // const { username, password, profile, bio } = adminDetails;

    try {
      // req header
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      // req body
      const reqBody = new FormData();

      for (let key in adminDetails) {
        reqBody.append(key, adminDetails[key]);
      }
      console.log(reqBody);
      console.log(reqHeader);

      const result = await updateAdminAPI(reqBody, reqHeader);
      console.log(result);
      if (result.status == 200) {
        alert(result.data.message);
      } else {
        alert(result.response.data);
      }
    } catch (err) {
      console.log("Error: " + err);
    }
  };

  const handleReset = () => {
    getAdmin();
    setPreview("");
  };

  const handleUpload = (e) => {
    console.log(e.target.files[0]);

    const url = URL.createObjectURL(e.target.files[0]);
    console.log(url);

    setPreview(url);
    setAdminDetails({ ...adminDetails, profile: e.target.files[0] });
  };

  return (
    <div>
      <div>
        <AdminHeader />
        <section>
          <div className="flex">
            <div className="w-64">
              <AdminSideBar />
            </div>
            <div className="w-2/3">
              <div>
                <div className="min-h-screen w-full bg-white px-10 py-10">
                  <h1 className="text-3xl font-semibold text-center mb-10">
                    Settings
                  </h1>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Left Side - Text */}
                    <div className="text-justify text-gray-700 leading-relaxed font-light">
                      <p className="mb-6">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Perspiciatis id maxime quia asperiores in cupiditate
                        voluptatum quisquam nemo vitae odio, facilis aperiam.
                        Ipsum incidunt labore asperiores! Blanditiis soluta fuga
                        aut? Lorem ipsum dolor sit amet consectetur adipisicing
                        elit. Sed neque, facilis?
                      </p>
                      <p>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Perspiciatis id maxime quia asperiores in cupiditate
                        voluptatum quisquam nemo vitae odio, facilis aperiam.
                        Ipsum incidunt labore asperiores! Blanditiis soluta fuga
                        aut? Lorem ipsum dolor sit amet consectetur adipisicing
                        elit. Sed neque, facilis, consequatur quos eveniet
                        inventore ipsam beatae iure fugiat eligendi quae laborum
                        incidunt eum quis, est blanditiis exercitationem velit
                        excepturi?
                      </p>
                    </div>

                    {/* Right Side - Profile Card */}
                    <div className="bg-blue-100 p-8 rounded-lg shadow-md flex flex-col items-center">
                      {/* Image Section */}
                      <div className="relative w-28 h-28 mb-6">
                        <label htmlFor="uploadImg">
                          <input
                            type="file"
                            id="uploadImg"
                            name="uploadImg"
                            hidden
                            onChange={(e) => handleUpload(e)}
                          />
                          <img
                            src={
                              preview
                                ? preview
                                : adminDetails?.profile
                                ? `${serverURL}/uploads/${adminDetails.profile}`
                                : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdK_dnE_5cezDHypwWCPUwWlUQU0y4pwvyDA&s"
                            }
                            alt="Profile"
                            className="w-full h-full rounded-full object-cover border border-gray-300"
                          />
                          <div
                            id="uploadImg"
                            className="absolute bottom-2 right-2 bg-yellow-400 text-white p-2 rounded-full hover:bg-yellow-500 transition"
                          >
                            ✏️
                          </div>
                        </label>
                      </div>

                      {/* Input Fields */}
                      <div className="w-full flex flex-col gap-4 mb-6">
                        <input
                          value={adminDetails ? adminDetails.username : ""}
                          type="text"
                          placeholder="Ann"
                          className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                          onChange={(e) =>
                            setAdminDetails({
                              ...adminDetails,
                              username: e.target.value,
                            })
                          }
                        />
                        <input
                          value={adminDetails ? adminDetails.password : ""}
                          type="password"
                          placeholder="admin123"
                          className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                          onChange={(e) =>
                            setAdminDetails({
                              ...adminDetails,
                              password: e.target.value,
                            })
                          }
                        />
                        <input
                          value={adminDetails ? adminDetails.bio : ""}
                          type="text"
                          placeholder="bio"
                          className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                          onChange={(e) =>
                            setAdminDetails({
                              ...adminDetails,
                              bio: e.target.value,
                            })
                          }
                        />
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-4 w-full justify-center">
                        <button
                          onClick={handleReset}
                          className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-2 rounded-md transition"
                        >
                          Reset
                        </button>
                        <button
                          className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2 rounded-md transition"
                          onClick={handleUpdate}
                        >
                          Update
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminSettings;
