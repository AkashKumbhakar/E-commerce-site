import api from "../api";
import axios from "axios";
let axiosInstance = axios.create(
    {
        baseURL : api,
    }
)
axiosInstance.interceptors.request.use(
    async function (config) {
        const token = sessionStorage.getItem("tokenValue") || localStorage.getItem("tokenValue");
        //console.log("token",token);
        if(token) {
            config.headers["x-access-token"] = token;
            //config.headers.Authorization = token
            //config.headers.Authorization = `Bearer ${token}`
        }
        return config;
    },
    function (err){
        return Promise.reject(err)
    }
);

export const fetchProfilePic = (media) =>{
    return api+'uploads/user/profile_pic/'+media;
}
export default axiosInstance