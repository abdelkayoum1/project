
import React, { useState } from 'react';
import '../index.css';
import '../utilite/navbar.css'
import Typography from '@mui/material/Typography';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';

import { Link, NavLink } from 'react-router-dom';

import Imge from '../images/Logo EduNova avec livre et école.png';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeDrawer = () => setOpen(false);

  const links = [
    { title: 'Dashboard', path: '/dashboard' },
    { title: 'Projects', path: '/allproject' },
    { title: 'Tasks', path: '/projects/:id' },
    { title: 'Meetings', path: '/mettings' },
    { title: 'Reports', path: '/reports' },
  ];

  return (
    <>
      <div className="navbar">

        {/* Logo */}
        <Typography className="navbar-logo">
          Collabspace
        </Typography>

        {/* Desktop Navigation */}
        <div className="dash">
          {links.map((link) => (
            <NavLink
              key={link.title}
              to={link.path}
              className="nav-link"
            >
              {link.title}
            </NavLink>
          ))}
        </div>

        {/* Search */}
        <div className="search">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input type="text" placeholder="Search" />
        </div>

        {/* Profile */}
        <Link to="/prefile" className="profile-link">
          <div className="photo">
            <Typography>Abdelkayoum</Typography>
            <Typography>UI/UX</Typography>
          </div>

          <div className="img">
            <img src={Imge} alt="Profile" />
          </div>
        </Link>

        {/* Mobile Menu Button */}
        <IconButton
          className="menu-button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <i className="fa-solid fa-bars"></i>
        </IconButton>

      </div>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={closeDrawer}
        className="mobile-drawer"
      >
        <div className="drawer-content">

          <div className="drawer-header">
            <Typography className="drawer-logo">
              Collabspace
            </Typography>

            <IconButton onClick={closeDrawer}>
              <i className="fa-solid fa-xmark"></i>
            </IconButton>
          </div>

          <div className="drawer-profile">
            <img src={Imge} alt="Profile" />
            <div>
              <Typography>Abdelkayoum</Typography>
              <Typography>UI/UX</Typography>
            </div>
          </div>

          <div className="drawer-links">
            {links.map((link) => (
              <NavLink
                key={link.title}
                to={link.path}
                className="drawer-link"
                onClick={closeDrawer}
              >
                {link.title}
              </NavLink>
            ))}
          </div>

          <Link
            to="/prefile"
            className="drawer-profile-link"
            onClick={closeDrawer}
          >
            My Profile
          </Link>

        </div>
      </Drawer>
    </>
  );
};

export default Navbar;
