import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import AuthPageLayout from "./layout/AuthPageLayout";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AuthPageLayout />}>
        <Route path="/" element={<Home />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
