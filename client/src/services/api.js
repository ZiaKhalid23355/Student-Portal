const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";




async function request(path, options = {}) {

  // Include Authorization header if token exists in localStorage
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });



  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || "Something went wrong. Please try again.");
  }

  return data;
}






function createResourceApi(resource) {

  return {

    getAll: () => 

      request(`/${resource}`), create: (payload) => 
        
        request(`/${resource}`, {

        method: "POST",

        body: JSON.stringify(payload),
      }),


    update: (id, payload) =>

      request(`/${resource}/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      }),

    remove: (id) =>

      request(`/${resource}/${id}`, {
        method: "DELETE",
      }),
  };
}


/*
 C R U D
 GET POST PUT DELETE

*/



export const studentsApi = createResourceApi("students");
export const attendanceApi = createResourceApi("attendance");

export const authApi = {
  register: (payload) =>
    request(`/users`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    request(`/users/login`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export { API_URL };
