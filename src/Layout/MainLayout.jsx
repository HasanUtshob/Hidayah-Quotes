import React from "react";
import { Outlet } from "react-router";
import Navber from "../Shared/Navber";

const MainLayout = () => {
  return (
    <div>
      <section>
        <Navber></Navber>
      </section>
      <section>
        <Outlet></Outlet>
      </section>
    </div>
  );
};

export default MainLayout;
