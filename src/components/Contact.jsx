import React from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

function Contact() {
  return (
    <>
      <Row className='m-5' id='contact'>
        <Col>
          <h3 className='text-dark'>let's connect!</h3>
          <FloatingLabel controlId="name" label="your name" className='mt-2'>
            <Form.Control type="text" placeholder="..." />
          </FloatingLabel>
          <FloatingLabel controlId="phone" label="phone" className='mt-2'>
            <Form.Control type="text" placeholder="..." />
          </FloatingLabel>
          <FloatingLabel controlId="message" label="message" className='mt-2'>
            <Form.Control as="textarea" placeholder="Leave a message here" style={{ height: '100px' }} />
          </FloatingLabel>
          <div className='d-flex justify-content-center align-items-center mt-3'>
            <button className='btn btn-info'>connect</button>
          </div>
        </Col>
        <Col className='d-flex flex-column justify-content-center align-items-center'>
          <h3 className='text-primary-emphasis text-center'>Get in touch!</h3>
          <a href='tel:9995103421' className='text-decoration-none text-dark'>999510xxxx</a>
          <a href='mailto:kaverisk64@gmail.com' className='text-decoration-none text-dark'>abc@gmail.com</a>
          {/* <a href="#" download>download</a> */}
        </Col>
      </Row>
    </>
  )
}

export default Contact