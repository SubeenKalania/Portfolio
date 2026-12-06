import { useLocation } from "react-router";

function Portal() {
  const { pathname } = useLocation();

  return <div key={pathname} className="portal" aria-hidden="true" />;
}

export default Portal;