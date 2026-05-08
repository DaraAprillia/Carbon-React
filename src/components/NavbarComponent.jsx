import {
    Navbar,
    NavbarBrand,
    NavbarCollapse,
    NavbarLink,
    NavbarToggle,
  } from "flowbite-react";
  import Logo from "../assets/Logo.png";
  import { Link, useLocation } from "react-router-dom";
  
  export default function NavbarComponent() {
    const location = useLocation();
  
    const isActive = (path) => location.pathname === path;
  
    return (
      <Navbar fluid rounded>
          <NavbarBrand href="/">
          <img src={Logo} className="w-15 h-15" alt="Logo" />
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Carbon Intensity App</span>
        </NavbarBrand>
    
        <NavbarCollapse>
          <NavbarLink as={Link} to="/" active={isActive("/")}>
            Dashboard
          </NavbarLink>
        </NavbarCollapse>
      </Navbar>
    );
  }