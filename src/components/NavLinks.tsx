import { NavLinkContent } from "../content/NavLinkContent";
import { Link, useNavigate } from "react-router";

const NavLinks = () => {
  const { linkNames } = NavLinkContent();
  const navigate = useNavigate();

  const filterNavLink = linkNames.filter(
    (link) => link.linkName !== linkNames[linkNames.length - 1].linkName,
  );
  return (
    <div className="flex md:flex-row flex-col gap-5 nav-desktop ">
      {filterNavLink.length > 0 &&
        filterNavLink.map((link) => (
          <Link
            key={link.linkName}
            to={link.routeLink}
            onClick={() => navigate(link.routeLink)}
            className="hover:underline"
          >
            {link.linkName}
          </Link>
        ))}
    </div>
  );
};

export default NavLinks;
