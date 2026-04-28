import { useParams } from "react-router-dom";

export default function CarDetails() {
  const { id } = useParams();

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold">Car Details</h1>
      <p>Car ID: {id}</p>
    </div>
  );
}