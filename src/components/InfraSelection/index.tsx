import { Card, CardContent, Stack, Typography } from "@mui/material";
import { features } from "./constants";
import Service from "../common/Service";

const InfraSelection = () => {
  const handleDragStart = (e: React.DragEvent, tag: string) => {
    e.dataTransfer.setData("text/plain", tag);
  };

  return (
    <Card>
      <CardContent>
        <Stack flexWrap="wrap" alignItems="flex-start">
          <Typography variant="h6">Available services</Typography>
          <Stack direction="row" flexWrap="wrap" alignItems="center">
            {features.map((feature) => (
              <Service
                isDraggable
                key={feature.name}
                feature={feature}
                handleDragStart={handleDragStart}
              />
            ))}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default InfraSelection;
