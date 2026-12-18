import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import my from '../assets/my.jpeg'
import About from './About';
function Home() {
  return (
    <>
      <Container className='mt-5' id='home'>
        <Row className='mt-5'>
          <Col className='d-flex flex-column justify-content-center align-items-center'>
            <h1 className='text-dark'>Kaveri sk</h1>
            <h2 className='text-danger'>Python full stack developer</h2>
            <About />
            <button className='btn btn-primary px-5'>Contact me</button>
          </Col>
          <Col  className='d-flex flex-column justify-content-center align-items-center'>
            <img id="avatar" src={my} alt="my" className=' border rounded-circle' width={"400px"} height={"400px"} />
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default Home