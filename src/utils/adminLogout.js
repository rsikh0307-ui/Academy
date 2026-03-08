const adminLogout = (navigate) => {
  localStorage.removeItem("adminToken");
  navigate("/admin/login");
};

export default adminLogout;