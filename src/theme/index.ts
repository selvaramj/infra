import { createTheme } from "@mui/material";
import { colors } from "./colors";

declare module "@mui/material/styles" {
  //   interface Palette {
  //     icon: {
  //       primary: string;
  //       secondary: string;
  //     };
  //   }
  interface PaletteOptions {
    icon?: {
      primary?: string;
      secondary?: string;
    };
  }
}

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: colors.primary,
        },
        secondary: {
          main: colors.secondary,
        },
        icon: {
          primary: colors.primary,
          secondary: colors.secondary,
        },
      },
    },
    dark: {
      palette: {
        common: {},
      },
    },
  },
});

export default theme;
