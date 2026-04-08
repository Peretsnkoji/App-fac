export function getActiveOutletId() {
    return localStorage.getItem("activeOutletId") || "";
  }
  
  export function setActiveOutletId(id) {
    localStorage.setItem("activeOutletId", String(id));
  }  