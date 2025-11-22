import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Tooltip from '@mui/material/Tooltip';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import './Home.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const navigate = useNavigate();

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  const handleNavigation = (route) => {
    navigate(route);
    setDrawerOpen(false); 
  };

  const handleHome = () => {
    navigate("/application");
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="homebg">
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{ backgroundColor: 'lightblue' }}>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
              onClick={toggleDrawer(true)} 
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h5" component="div" sx={{ flexGrow: 1 }}>
              Dreamity
            </Typography>
            <Button color="inherit" onClick={handleLogout}>Logout</Button>
          </Toolbar>
        </AppBar>

        <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={toggleDrawer(false)}
          PaperProps={{
            sx: { backgroundColor: 'lightblue' }, 
          }}
        >
          <Box
            sx={{
              width: 250,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '100%', 
            }}
            role="presentation"
            onClick={toggleDrawer(false)} 
            onKeyDown={toggleDrawer(false)}
          >
            <List>adleNavigation("/help")
                <ListItemText primary="Help"/>
              
            </List>

            <Box className="profileBox">
              <Tooltip title="mythiliperiyasamy229@gmail.com" placement="top">
                <IconButton sx={{ color: 'white' }}>
                  <AccountCircleIcon fontSize="large" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Drawer>
      </Box>
      
      <div className='word'>
        <h1>Let's take a time to make our dream </h1>
        <h1 style={{ marginLeft: "120px" }}>into reality</h1>
      </div>
      <div className='do'>
        <h3 style={{marginLeft:"180px",color:'pink'}}>Your clock is running! Dont wait..</h3>
        
        </div>
      
      
      
      {/* <div className='avatar-img'>
        <img src='' alt="Avatar" />
      </div> */}
      <div className='dont'>
        <div className='start'>
        <button className='start-bt' onClick={handleHome}>Let's start</button>
      </div>
      </div>
    </div>
  );
};

export default Home;
