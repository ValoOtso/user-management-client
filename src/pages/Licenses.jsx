import { useEffect, useState } from "react";
import { getLicenses } from "../api/licenses";

export default function Licenses() {
  const [licenses, setLicenses] = useState([]);

  useEffect(() => {
    getLicenses().then(setLicenses);
  }, []);

  return (
    <div>
      <h1>Licenses</h1>

      {licenses.map((license) => (
        <div key={license.id}>{license.name}</div>
      ))}
    </div>
  );
}
