import { useEffect, useState } from "react";
import { apiFetch } from "../api/api";
import { getActiveOutletId, setActiveOutletId } from "../store/outletStore";

export default function OutletSwitcher() {
  const [outlets, setOutlets] = useState([]);
  const [value, setValue] = useState(getActiveOutletId());

  useEffect(() => {
    apiFetch("/outlets").then((data) => {
      setOutlets(data || []);
      if (!value && data?.length) {
        setValue(String(data[0].id));
        setActiveOutletId(data[0].id);
      }
    });
  }, []);

  function handleChange(e) {
    setValue(e.target.value);
    setActiveOutletId(e.target.value);
  }

  return (
    <select value={value} onChange={handleChange} className="outlet-switcher">
      {outlets.map((outlet) => (
        <option key={outlet.id} value={outlet.id}>
          {outlet.name} ({outlet.outlet_type})
        </option>
      ))}
    </select>
  );
}