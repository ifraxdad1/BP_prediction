import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const PageTitle = () => {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;

    let pageTitle = "BBP System";

    switch (path) {
      case "/":
        pageTitle = "Home - BBP System";
        break;
      case "/prediction":
        pageTitle = "Prediction - BBP System";
        break;
      case "/history":
        pageTitle = "History - BBP System";
        break;
      case "/login":
        pageTitle = "Login - BBP System";
        break;
      case "/register":
        pageTitle = "Register - BBP System";
        break;
      case "/profile":
        pageTitle = "Profile - BBP System";
        break;
      case "/admin/admindash":
        pageTitle = "Admin Page - BBP System";
        break;
      case "/admin/dataset-chart":
        pageTitle = "Admin Dataset Page  - BBP System";
        break;
      case "/admin/system-chart":
        pageTitle = "Admin System Page - BBP System";
        break;
      case "/admin/adduser":
        pageTitle = "Admin Add User - BBP System";
        break;
      case "/admin/viewUsers":
        pageTitle = "Admin View Users - BBP System";
        break;
      case "/admin/description":
        pageTitle = "Admin Description - BBP System";
        break;
      case "/admin/report":
        pageTitle = "Admin Report Page - BBP System";
        break;
      case "/admin/profile":
        pageTitle = "Profile Admin - BBP System";
        break;
      case "/admin/settings":
        pageTitle = "Setting Page - BBP System";
        break;
      default:
        pageTitle = "BBP System";
    }

    document.title = pageTitle;
  }, [location]);
};



export default PageTitle;