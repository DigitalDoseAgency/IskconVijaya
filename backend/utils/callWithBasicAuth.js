const axios = require("axios");
const BASE_URL = process.env.ICS_BASE_URL || "https://server.iskconapp.com/ics/api/ah";
const callWithBasicAuth = async (cn, an, params = {}) => {
    try {
        const response = await axios.get("https://server.iskconapp.com/ics/api/actionHandler", {
            params: {
                cn,
                an,
                ...params   
            },
            withCredentials: true,
            auth: {
                username: process.env.ICS_USERNAME,
                password: process.env.ICS_PASSWORD
            }
        });
        console.log(response,"response")
        return response.data;
    } catch (error) {
        console.error("ICS API Error:", error);
        return error.response ? error.response.data : { success: false, message: "Unknown error occurred" };  
    }
}

module.exports = callWithBasicAuth