import { Outlet, useParams } from "react-router";

const Dynamic = () => {

  return (
    <div>
      <h1>Dynamic Page</h1>
      <p>This is a dynamic page.</p>

        <Outlet />
    </div>
  );
};

export default Dynamic;
