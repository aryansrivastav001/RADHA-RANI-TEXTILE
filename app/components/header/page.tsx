// Finalized Responsive Header with Custom Animated Toggle
'use client';

import React, { useState } from 'react';
import { Navbar, Nav, Container, Button, Offcanvas } from 'react-bootstrap';
import Link from 'next/link';

export default function Header() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <Navbar expand="xl" variant="light" bg="white" className="shadow-sm py-0 m-0" style={{ height: '80px' }}>
      <Container>
        {/* Left side: Brand Logo Space */}
        <Navbar.Brand as={Link} href="/" className="p-0 d-flex align-items-center">
          <img src="/images/998858.png" className="img-fluid me-5" style={{ width: "200px", height: "80px", objectFit: "contain" }}/>
        </Navbar.Brand>

        {/* Desktop Navigation (visible on xl and up) */}
        <Navbar.Collapse id="basic-navbar-nav" className="d-none d-xl-flex">
          <Nav className="ms-auto align-items-center">
            {/* Navigation Links */}
            <Nav.Link as={Link} href="/" className="px-3">HOME</Nav.Link>
            <Nav.Link as={Link} href="/products" className="px-3">PRODUCT</Nav.Link>
            <Nav.Link as={Link} href="/about" className="px-3">ABOUT</Nav.Link>
            <Nav.Link as={Link} href="/location" className="px-3">LOCATION</Nav.Link>

            {/* Right side: Red Button Linked to Contact Page */}
            <Link
              href="/contact"
              className="btn btn-danger ms-xl-3 px-4 d-inline-flex align-items-center"
              style={{ backgroundColor: "rgb(216,27,42)", border: 'none', fontWeight: 'bold' }}
            >
              Get In Touch
            </Link>
          </Nav>
        </Navbar.Collapse>

        {/* Unique Custom Toggle Button */}
        <button
          className="navbar-toggler d-xl-none border-0 p-2"
          onClick={() => setShow(!show)}
          style={{ background: 'none', display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-end', outline: 'none', boxShadow: 'none', position: 'relative', zIndex: 1100 }}
        >
          <span style={{ width: '30px', height: '3px', backgroundColor: show ? 'white' : 'black', display: 'block', transition: '0.3s', transform: show ? 'rotate(45deg) translate(7px, 6px)' : 'none' }}></span>
          <span style={{ width: '20px', height: '3px', backgroundColor: show ? 'transparent' : 'black', display: 'block', transition: '0.3s', opacity: show ? 0 : 1 }}></span>
          <span style={{ width: show ? '30px' : '25px', height: '3px', backgroundColor: show ? 'white' : 'black', display: 'block', transition: '0.3s', transform: show ? 'rotate(-45deg) translate(6px, -6px)' : 'none' }}></span>
        </button>

        <Navbar.Offcanvas
          id="offcanvasNavbar-expand-xl"
          aria-labelledby="offcanvasNavbarLabel-expand-xl"
          placement="end"
          show={show}
          onHide={handleClose}
          style={{ backgroundColor: '#000033', color: 'white' }}
          className="d-xl-none" // Hide offcanvas on xl and up
        >
          <Offcanvas.Header className="py-3">
            {/* Offcanvas Brand Logo Space */}
            <Offcanvas.Title id="offcanvasNavbarLabel-expand-xl">
              <Navbar.Brand as={Link} href="/" className="fw-bold text-white">
                BRAND LOGO
              </Navbar.Brand>
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="px-4">
            <Nav className="ms-auto align-items-start w-100">
              {/* Navigation Links */}
              <Nav.Link as={Link} href="/" onClick={handleClose} className="text-white border-bottom border-white-50 w-100 py-3 px-0">HOME</Nav.Link>
              <Nav.Link as={Link} href="/products" onClick={handleClose} className="text-white border-bottom border-white-50 w-100 py-3 px-0">PRODUCT</Nav.Link>
              <Nav.Link as={Link} href="/about" onClick={handleClose} className="text-white border-bottom border-white-50 w-100 py-3 px-0">ABOUT</Nav.Link>
              <Nav.Link as={Link} href="/location" onClick={handleClose} className="text-white border-bottom border-white-50 w-100 py-3 px-0">LOCATION</Nav.Link>

              {/* Right side: Red Button Linked to Contact Page */}
              <div className="w-100 mt-4 d-flex justify-content-start">
                <Link
                  href="/contact"
                  onClick={handleClose}
                  className="btn btn-danger px-4 rounded-pill d-inline-flex align-items-center"
                  style={{ backgroundColor: "rgb(216,27,42)", border: 'none', fontWeight: 'bold' }}
                >
                  Get in touch
                </Link>
              </div>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}