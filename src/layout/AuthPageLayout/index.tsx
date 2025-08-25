import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Box } from "@mui/material";
import { Outlet } from "react-router";

const AuthPageLayout = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "calc(100vh - 20px)",
        gap: 2,
      }}
    >
      <Header />
      <main style={{ flex: 1, margin: "10px" }}>
        {/* Main content area */}
        <Outlet />
      </main>
      <Footer />
    </Box>
  );
};

export default AuthPageLayout;
