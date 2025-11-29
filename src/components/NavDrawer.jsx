import React, { useState } from "react";
import {
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Toolbar,
  AppBar,
  Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import GridViewIcon from "@mui/icons-material/GridView";
import ChecklistIcon from "@mui/icons-material/Checklist";

export default function NavDrawer() {
  const [open, setOpen] = useState(false);

  const toggleDrawer = () => setOpen(!open);

  return (
    <>
      {/* AppBar */}
      <AppBar position="fixed">
        <Toolbar>
          <IconButton edge="start" color="inherit" onClick={toggleDrawer}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6">MUI Demo App</Typography>
        </Toolbar>
      </AppBar>

      <Toolbar /> {/* AppBar分の余白 */}

      {/* Drawer */}
      <Drawer open={open} onClose={toggleDrawer}>
        <List sx={{ width: 240 }}>
          <ListItem button onClick={toggleDrawer}>
            <ListItemIcon>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText primary="ボタンデモ" />
          </ListItem>

          <ListItem button onClick={toggleDrawer}>
            <ListItemIcon>
              <GridViewIcon />
            </ListItemIcon>
            <ListItemText primary="グリッドデモ" />
          </ListItem>

          <ListItem button onClick={toggleDrawer}>
            <ListItemIcon>
              <ChecklistIcon />
            </ListItemIcon>
            <ListItemText primary="フォームデモ" />
          </ListItem>
        </List>
      </Drawer>
    </>
  );
}
