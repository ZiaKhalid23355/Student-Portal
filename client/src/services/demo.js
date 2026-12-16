// Demo accounts for the live demo (created by the server's demo seed).
// Demo buttons and /demo/... links are only shown when VITE_DEMO_MODE=true.
export const isDemoMode = import.meta.env.VITE_DEMO_MODE === "true";

export const demoAccounts = {
  faculty: { email: "faculty@demo.com", password: "demo1234" },
  student: { email: "student@demo.com", password: "demo1234" },
};
