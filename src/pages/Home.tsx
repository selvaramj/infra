import { Stack } from "@mui/material";
import InfraSelection from "../components/InfraSelection";
import InfraConfiguration from "../components/InfraConfiguration";

const Home = () => {
  return (
    <Stack gap={2}>
      <InfraSelection />
      <InfraConfiguration />
    </Stack>
  );
};

export default Home;
