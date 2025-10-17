import Header from "./Header";
import { Outlet } from "react-router-dom";

function Root() {
  return (
    <div>
      <Header />
      <hr />
      <Outlet />
    </div>
  );
}
export default Root;
