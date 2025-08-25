import { Box, Card, CardContent, Grid, Stack, Typography } from "@mui/material";
import { environments } from "./constants";
import styling from "./InfraConfiguration.module.scss";
import { useEffect, useState } from "react";
import { features } from "../InfraSelection/constants";
import Service from "../common/Service";

console.log(styling);

const InfraConfiguration = () => {
  const [draggingElement, setDraggingElement] = useState<string | null>(null);
  const [tags, setTags] = useState<Record<string, (typeof features)[0][]>>({});

  useEffect(() => {
    const tagStateValues = environments.reduce((acc, env) => {
      acc[env.name] = [];
      return acc;
    }, {} as Record<string, (typeof features)[0][]>);
    setTags(tagStateValues);
  }, []);

  const handleTagDrop = (e: React.DragEvent, envName: string) => {
    e.preventDefault();
    const data = e.dataTransfer.getData("text/plain");
    const isValidTag = features.findIndex((feature) => feature.name === data);
    // console.log("Data", data, e.currentTarget.children.item(0));
    if (isValidTag !== -1) {
      setTags((prevTags) => {
        const updatedTags = { ...prevTags };
        updatedTags[envName] = [
          ...(updatedTags[envName] || []),
          features[isValidTag],
        ];
        return updatedTags;
      });
    }
  };

  return (
    <Card>
      <CardContent>
        <Grid container spacing={2} className={styling.wrapper}>
          <Grid size={12}>
            <Typography variant="h6">Infrastructure Configuration</Typography>
          </Grid>
          {environments.map((env) => (
            <Grid key={env.name} size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
              <Stack
                p={2}
                borderRadius={1}
                minHeight={"250px"}
                sx={{ border: `1px solid ${env.color}` }}
              >
                <Typography variant="subtitle1" color={env.color}>
                  {env.name}
                </Typography>
                <div
                  color={env.color}
                  onDragEnter={(e) => {
                    console.log("Drag Enter:", env.name);
                    e.preventDefault();
                    setDraggingElement(env.name);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    console.log("Drag Over:", env.name);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleTagDrop(e, env.name);
                    setDraggingElement(null);
                    console.log("Dropped on:", env.name);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setDraggingElement(null);
                    console.log("Drag Leave:", env.name);
                  }}
                  className={styling["drop-area"]}
                  style={{
                    border: `1px ${
                      draggingElement === env.name ? "solid" : "dashed"
                    } ${env.color}`,
                    backgroundColor:
                      draggingElement === env.name ? "gray" : "transparent",
                  }}
                >
                  <Box p={2}>
                    {tags[env.name] && tags[env.name].length > 0 ? (
                      tags[env.name].map((tag, index) => (
                        <Service
                          key={index}
                          feature={tag}
                          isDraggable={false}
                        />
                      ))
                    ) : (
                      <Typography variant="body2" color="textSecondary">
                        Drag and drop components here
                      </Typography>
                    )}
                  </Box>
                </div>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default InfraConfiguration;
