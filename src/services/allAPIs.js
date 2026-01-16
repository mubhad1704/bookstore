import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Function to call API endpoints
//1 Register User 
export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}
// 2 Login User
export const loginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}
// 3. Google Login User
export const googleLoginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}
// 3. Add book
export const addBookAPI = async(reqBody, reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}
// 4. Get home book
export const getHomeBooksAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/api/getHomeBooks`,{},{})
}
// 5. Get All book
export const getAllBooksAPI = async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAllBooks?search=${searchKey}`,{},reqHeader)
}
// 6. ViewBook
export const viewBookAPI = async(id, reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBook/${id}`,{},reqHeader)
}

export const getAllAdminBooksAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAllAdminBooks`,{},reqHeader)
}

export const getUsersAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getUsers`,{},reqHeader)
}

// Admin _update user
export const updateAdminAPI = async (reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/api/update-admin`,reqBody,reqHeader)
}
// Get admin
export const getAdminAPI = async (reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/api/get-admin`,{},reqHeader)
}
// Get user
export const getUserAPIAPI = async (reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/api/get-user`,{},reqHeader)
}

// User _update user
export const updateUserAPI = async (reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/api/update-user`,reqBody,reqHeader)
}

// Payment API
export const paymentAPI = async (reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/api/makePayment`,reqBody,reqHeader)
}