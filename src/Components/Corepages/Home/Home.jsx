import { AppBar, Button, Card, CardContent, CardMedia, Container, Grid, Toolbar, Typography } from '@mui/material'
import './Home.css'


const Home = () => {
  
    return (
    <div className="homepage">
     
      <AppBar position="static" className="navbar">
        <Toolbar>
          <Typography variant="h6" className="logo">
            YourNGO
          </Typography>
          <div className="nav-buttons">
            <Button color="inherit">About</Button>
            <Button color="inherit">Projects</Button>
            <Button color="inherit">Contact</Button>
            <Button variant="contained" color="secondary">Donate</Button>
          </div>
        </Toolbar>
      </AppBar>

      <section className="hero">
        <div className="hero-overlay" />
        <Container className="hero-content">
          <Typography variant="h2" gutterBottom>
            Empowering Communities
          </Typography>
          <Typography variant="h6" paragraph>
            Join us in creating sustainable change around the world.
          </Typography>
          <Button variant="contained" color="primary" size="large">
            Get Involved
          </Button>
        </Container>
      </section>

      <Container className="mission-section">
        <Typography variant="h4" align="center" gutterBottom>
          Our Mission
        </Typography>
        <Typography variant="body1" align="center">
          We partner with local communities to deliver healthcare, education, and clean water solutions.
        </Typography>
      </Container>

      <Container className="projects-section">
        <Typography variant="h4" align="center" gutterBottom>
          Featured Projects
        </Typography>
        <Grid container spacing={4}>
          {featuredProjects.map((proj) => (
            <Grid item xs={12} sm={6} key={proj.title}>
              <Card className="project-card">
                <CardMedia
                  component="img"
                  height="180"
                  image={proj.image}
                  alt={proj.title}
                />
                <CardContent>
                  <Typography variant="h6">{proj.title}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {proj.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <footer className="footer">
        <Container>
          <Typography variant="body2" align="center">
            © {new Date().getFullYear()} YourNGO. All rights reserved.
          </Typography>
        </Container>
      </footer>
    </div>
  )
}

export default Home