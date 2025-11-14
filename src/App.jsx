 import { useEffect, useState } from 'react'
 import { Link as RouterLink, NavLink, Route, Routes } from 'react-router-dom'
 import './App.css'
 import Home from './pages/Home.jsx'
 import TextAdventure from './pages/TextAdventure.jsx'
 import QuizMaster from './pages/QuizMaster.jsx'
 import NotFound from './pages/NotFound.jsx'
 import Toaster from './components/Toaster.jsx'
 import { AppBar, Toolbar, Typography, Container, Box, Select, MenuItem, Button, IconButton, Drawer, List, ListItemButton, ListItemText } from '@mui/material'
 import MenuIcon from '@mui/icons-material/Menu'

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('kn_theme') || 'auto');
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
    localStorage.setItem('kn_theme', theme);
  }, [theme]);

  const [open, setOpen] = useState(false);

  return (
    <Box id="root-wrap">
      <AppBar position="fixed" color="default" enableColorOnDark elevation={2}>
        <Toolbar sx={{ display: 'flex', gap: 2 }}>
          <Typography variant="h6" component={RouterLink} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}>
            KN-Lang Games
          </Typography>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            <Button color="inherit" component={RouterLink} to="/" sx={{ textTransform: 'none' }}>Home</Button>
            <Button color="inherit" component={RouterLink} to="/adventure" sx={{ textTransform: 'none' }}>Text Adventure</Button>
            <Button color="inherit" component={RouterLink} to="/quiz" sx={{ textTransform: 'none' }}>Quiz Master</Button>
            <Select size="small" value={theme} onChange={(e) => setTheme(e.target.value)} sx={{ ml: 1, minWidth: 140 }}>
              <MenuItem value="auto">Auto theme</MenuItem>
              <MenuItem value="light">Light</MenuItem>
              <MenuItem value="dark">Dark</MenuItem>
            </Select>
          </Box>
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton color="inherit" onClick={() => setOpen(true)} aria-label="open menu">
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, p: 2, display: 'grid', gap: 1 }} role="presentation" onClick={() => setOpen(false)}>
          <List>
            <ListItemButton component={RouterLink} to="/">
              <ListItemText primary="Home" />
            </ListItemButton>
            <ListItemButton component={RouterLink} to="/adventure">
              <ListItemText primary="Text Adventure" />
            </ListItemButton>
            <ListItemButton component={RouterLink} to="/quiz">
              <ListItemText primary="Quiz Master" />
            </ListItemButton>
          </List>
          <Select size="small" value={theme} onChange={(e) => setTheme(e.target.value)}>
            <MenuItem value="auto">Auto theme</MenuItem>
            <MenuItem value="light">Light</MenuItem>
            <MenuItem value="dark">Dark</MenuItem>
          </Select>
        </Box>
      </Drawer>
      {/* Spacer to offset fixed AppBar height */}
      <Toolbar />
      <Container component="main" maxWidth={false} disableGutters sx={{ py: 3, px: { xs: 2, sm: 3 } }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/adventure" element={<TextAdventure />} />
          <Route path="/quiz" element={<QuizMaster />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>
      <Toaster />
    </Box>
  )
}

export default App
