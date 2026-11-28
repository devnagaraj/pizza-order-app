import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';

const PickoftheWeek = () => {
  const [show, setShow] = useState(false);

  return (
    <section id="musttry" className="my-3">
      <div className="text-center my-2 py-3">
        <h2 className="display-5 text-primary ">
          <i className="bi bi-search"></i>pick of the week
        </h2>
      </div>
      <Container>
        <div className="row align-items-center">
          <div className="col md={7}">
            <Image
              src={require('../assets/two.jpeg')}
              fluid={true}
              alt="pizzaa"
            />
          </div>
          <div className="col md={5}">
            <div className="p-3">
              <h2 className="h1">Double Cheese pizza</h2>
              <p className="lead text-muted">
                have a great meal as a pizza
              </p>
              <button
                variant="primary"
                onClick={() => setShow(true)}
              >
                <i className="bi bi-bag"></i>BUY NOW
              </button>
            </div>
          </div>
        </div>

        <ToastContainer
          className="position-fixed bottom-0 end-0 p-3"
          position="bottom-end"
          style={{ zIndex: 1 }}
        >
          <Toast
            onClose={() => setShow(false)}
            show={show}
            delay={3000}
            autohide
          >
            <Toast.Header closeButton={false}>
              <img
                src="holder.js/20x20?text=%20"
                className="rounded me-2"
                alt=""
              />
              <strong className="me-auto">bootstrap</strong>
              <small>11 mins ago</small>
            </Toast.Header>
            <Toast.Body>item added to cart</Toast.Body>
          </Toast>
        </ToastContainer>
      </Container>
    </section>
  );
};

export default PickoftheWeek;