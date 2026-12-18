import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
function Projects() {

  const myProject = [
    {
      title: "Legal Advisor",
      description: `Developed a web-based Legal Advisor application using Python,
    Django, and MySQL to provide users with legal information and assistance.
    The system includes user authentication, role-based access, and legal
    service management with a user-friendly interface.`,
      image: "/projects/Legal Advisor Hero Workspace.png"
    },
    {
      title: "Fraud QR Detection System",
      description: `Developed a QR code fraud detection system using Python,
    Django REST Framework, and OpenCV to scan and analyze QR codes. The
    application identifies QR codes as valid, suspicious, invalid, or
    unreadable to help users detect potentially fraudulent links and improve
    digital security.`,
      image: "/projects/Fraud QR Detection System Poster.png"
    },
    {
      title: "Glam Guide AI – AI-Powered Beauty Recommendation System",
      description: `Developed an AI-powered beauty application using Python,
    Django REST Framework, and MySQL. The system manages AI models and skin
    analysis data, allowing users to analyze skin conditions and receive
    personalized skincare recommendations through an API-based backend.`,
      image: "/projects/Glam Guide AI Beauty Dashboard.png"
    },
    {
      title: "SkySafe AI – AI-Powered Airline Safety Assistant",
      description: `Developed an AI-powered airline assistance application using
    Python and Flask, designed to improve passenger safety and travel
    awareness. The platform aims to provide flight-related information,
    emergency assistance, safety guidance, and real-time travel support
    through an intelligent user-friendly interface.`,
      image: "/projects/SkySafe AI Travel Safety Banner.png"
    }
  ];


  return (
    <div id='projects'>
      <h3 className='text-center text-black mt-5'>Projects</h3>
      <Row className='m-5'>
        {
          myProject.map((prj) => (
            <Col>
              <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={prj.image} height={'200px'}/>
                <Card.Body>
                  <Card.Title>{prj.title}</Card.Title>
                  <Card.Text>
                    {prj.description}
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        }
      </Row>
    </div>
  )
}

export default Projects