import { Typography } from "@mui/material";

const Footer = () => {
  return (
    <footer>
      <Typography variant="body2" color="textSecondary" align="center">
        My App © {new Date().getFullYear()}
      </Typography>
    </footer>
  );
};

export default Footer;
