import axiosInstance from "./axios"; // Adjust the path based on your project structure

export const fetchAllCars = async () => {
  try {
    const response = await axiosInstance.get("/view/cars"); // Replace '/view/cars' with your actual API endpoint
    // Ensure response.data is an array
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    console.error("Error fetching cars:", error);
    return []; // Return empty array on error instead of throwing
  }
};