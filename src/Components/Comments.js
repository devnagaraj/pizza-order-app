import React from 'react';
import Col from 'react-bootstrap/Col';
import InputGroup from 'react-bootstrap/InputGroup';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

const Comments = () => {
  return (
    <section id="contact" className="">
      <div className="text-center">
        <h2 className="text-primary">
          Comments <i className="bi bi-chat"></i>
        </h2>
      </div>
      <container>
        <row className="justify-content-center">
          <Col md={6}>
            <form>
              
              <InputGroup className="mb-3">
                <InputGroup.Text id="basic-addon1">
                  <i className="bi bi-envelope-open"></i>
                </InputGroup.Text>
                <FloatingLabel
                  controlId="floatingInput"
                  label="Email address"
                >
                  <Form.Control type="email" placeholder="name@example.com" />
                </FloatingLabel>
              </InputGroup>

              <InputGroup className="mb-3">
              <InputGroup.Text id="basic-addon1">
               <i class="bi bi-person"></i>
              </InputGroup.Text>
             
                <FloatingLabel
                  controlId="floatingInput"
                  label="Phone Number"
                >
                  <Form.Control type="phone" placeholder=" " />
                </FloatingLabel>
              </InputGroup>

              <FloatingLabel
                controlId="floatingTextarea"
                label="Comments"
                className="mb-3"
              >
                <Form.Control
                  as="textarea"
                  placeholder="Leave a comment here"
                />
              </FloatingLabel>
            </form>
          </Col>
        </row>
      </container>
    </section>
  );
};

export default Comments;