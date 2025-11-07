import React from "react";
import { Outlet } from "react-router-dom";
// import Header from "../layouts/Header"
// import Footer from "../layouts/Footer"

function Layout() {
  return (
    <>
      {/* <Header /> */}
      <main>
        <Outlet />
      </main>
      {/* <Footer /> */}
    </>
  )
}

export default Layout;
