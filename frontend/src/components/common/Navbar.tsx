import {
  Breadcrumbs,
  Typography,
  Link,
  Box,
} from "@mui/material";
import { Link as RouterLink, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const pathnames = location.pathname
    .split("/")
    .filter(Boolean);

  return (
    <Box sx={{ mb: 0 }}>
      <Breadcrumbs>
        <Link
          component={RouterLink}
          to="/dashboard"
          underline="hover"
        >
          Dashboard
        </Link>

        {pathnames.map((name, index) => {
          const last =
            index === pathnames.length - 1;

          return last ? (
            <Typography key={name}>
              {name}
            </Typography>
          ) : (
            <Typography key={name}>
              {name}
            </Typography>
          );
        })}
      </Breadcrumbs>
    </Box>
  );
};

export default Navbar;