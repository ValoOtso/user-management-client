import { useEffect, useState } from "react";
import { getLicenses } from "../api/licenses";
import { useNavigate } from "react-router-dom";

export default function Licenses() {
  const [licenses, setLicenses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getLicenses().then(setLicenses);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    navigate("/");
  };

  return (
    <div>
      <button onClick={handleLogout}>Log out</button>

      <h1>Licenses</h1>

      {licenses.length === 0 ? (
        <p>No licenses found.</p>
      ) : (
        licenses.map((license) => (
          <div key={license.id}>
            <p>Tools: {license.tools}</p>
            <p>Type: {license.license_type}</p>
            <p>Active: {license.is_active ? "Yes" : "No"}</p>
            <p>Customer: {license.customer}</p>
          </div>
        ))
      )}
    </div>
  );
}
