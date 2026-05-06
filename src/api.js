const BASR_URL = "https://api.freeapi.app/api/v1/users";

export const apiClient = async function (endpoint, method = "GET", body = null) 
{
  const token = localStorage.getItem("accessToken")

  const options = {
    method,
    headers:{
      "Content-Type" : "application/json",
      ...(token && {Authorization: `bearer ${token}`})
    }

    
  }

  if(body) options.body = JSON.stringify(body)

    const response = await fetch(`${BASR_URL}${endpoint}`, options)

    return await response.json()
}