import { Button, Tooltip, Typography } from "@mui/material";
import React from "react";
import type { features } from "../InfraSelection/constants";

export interface ServiceProps {
  feature: (typeof features)[0];
  handleDragStart?: (e: React.DragEvent, name: string) => void;
  isDraggable?: boolean;
}

const Service = ({ feature, handleDragStart, isDraggable }: ServiceProps) => {
  return (
    <Tooltip key={feature.name} title={feature.description} arrow>
      <Button
        draggable={isDraggable}
        onDragStart={(e) => handleDragStart && handleDragStart(e, feature.name)}
        variant="outlined"
        style={{
          border: `1px solid ${feature.color}`,
          margin: "10px",
          color: feature.color,
        }}
      >
        <Typography variant="h6">{feature.name}</Typography>
      </Button>
    </Tooltip>
  );
};

export default Service;
