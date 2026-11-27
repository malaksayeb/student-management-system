export const API_URL = "http://localhost:8082/students";

export const formatSalary = (value) =>
  value === null || value === undefined || value === ""
    ? "-"
    : "₹" + Number(value).toLocaleString("en-IN");