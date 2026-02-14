import { useEffect, useState } from "react";
import CarCard from "../../components/CarCard";
import axiosInstance from "../../api/axios";

export const fetchAllCars = async () => {
  try {
    const response = await axiosInstance.get("/view/cars");
    // Ensure response.data is an array
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    console.error("Error fetching cars:", error);
    return []; // Return an empty array in case of error
  }
};

const ViewCars = () => {
  const [cars, setCars] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadCars = async () => {
      try {
        const data = await fetchAllCars();
        // Ensure data is an array
        setCars(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error loading cars:", err);
        setError("Failed to load cars");
        setCars([]); // Set empty array on error
      }
    };
    loadCars();
  }, []);

  return (
    <div className="container">
      {cars.length === 0 ? (
        <>
          <div>No cars available at the moment</div>
        </>
      ) : (
        <>
          <h1 className="my-4">Available Cars</h1>
          {error && <p>{error}</p>}
          <div className="row">
            {cars.map((car) => (
              <div className="col-md-4" key={car.id}>
                <CarCard car={car} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ViewCars;