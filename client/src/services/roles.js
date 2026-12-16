// Where each role lands after logging in
export const dashboardFor = (role) =>
  role === "faculty" ? "/faculty/dashboard" : "/student/dashboard";
