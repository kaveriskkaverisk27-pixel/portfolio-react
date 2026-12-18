import ProgressBar from 'react-bootstrap/ProgressBar';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Skills() {
  return (
    <div className='mt-6 mx-6' id='skills'>
      <h4 className='text-dark'>Technical Skills</h4>
      <Row className="g-2">
        <Col>
          <span>Python</span>
          <ProgressBar variant="primary" now={90} label="90%" />

          <span>Django</span>
          <ProgressBar variant="success" now={90} label="90%" />

          <span>CSS</span>
          <ProgressBar variant="success" now={90} label="90%" />
        </Col>
        <Col>
          <span>MySQL</span>
          <ProgressBar variant="success" now={90} label="90%" />

          <span>HTML5</span>
          <ProgressBar variant="success" now={90} label="90%" />

          <span>Bootstrap</span>
          <ProgressBar variant="primary" now={90} label="90%" />
        </Col>
      </Row>
      <br></br>
      <h4 className='text-dark'>Professional Skills</h4>
      <Row className='g-2'>
        <Col>
          <span>Problem-Solving</span>
          <ProgressBar variant="success" now={90} label="90%" />
          <span>Communication</span>
          <ProgressBar variant="success" now={90} label="90%" />
          <span>Quick Learning</span>
          <ProgressBar variant="primary" now={90} label="90%" />
        </Col>
        <Col>
          <span>Teamwork</span>
          <ProgressBar variant="primary" now={90} label="90%" />
          <span>Adaptability</span>
          <ProgressBar variant="success" now={90} label="90%" />
          <span>Time Management</span>
          <ProgressBar variant="success" now={90} label="90%" />
        </Col>
      </Row>
      <br></br>
      <h4 className='text-dark'>Development Skills</h4>
      <Row className='g-2'>
        <Col>
          <span>Backend Development</span>
          <ProgressBar variant="success" now={90} label="90%" />
          <span>Full Stack Web Development</span>
          <ProgressBar variant="primary" now={90} label="90%" />
          <span>Database Management</span>
          <ProgressBar variant="success" now={90} label="90%" />
        </Col>
        <Col>
          <span>Debugging and Troubleshooting</span>
          <ProgressBar variant="success" now={90} label="90%" />
          <span>Frontend Development</span>
          <ProgressBar variant="success" now={90} label="90%" />
          <span>Object-Oriented Programming (OOP)</span>
          <ProgressBar variant="primary" now={90} label="90%" />
        </Col>
      </Row>
      <br></br>
      <h4 className='text-dark'>Additional Knowledge</h4>
      <Row className='g-2'>
        <Col>
          <span>AI Fundamentals</span>
          <ProgressBar variant="primary" now={90} label="90%" />
          <span>AI Prompt Literacy</span>
          <ProgressBar variant="success" now={90} label="90%" />
        </Col>
        <Col>
          <span>Software Quality Assurance</span>
          <ProgressBar variant="success" now={90} label="90%" />
          <span>Software Engineering Fundamentals</span>
          <ProgressBar variant="primary" now={90} label="90%" />
        </Col>
      </Row>
    </div>
  )
}
export default Skills