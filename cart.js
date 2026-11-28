import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Orders from './orders';

const Cart = () => {
  const [show, setShow] = useState(false);

  return (
    <>
      <Button
        variant="light"
        onClick={() => setShow(!show)}
        className="ms-3 me-2 position-relative"
      >
        <i className="bi bi-cart"></i>
        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
          3
          <span className="visually-hidden">Cart</span>
        </span>
      </Button>

      <Offcanvas
        show={show}
        onHide={() => setShow(false)}
        placement="end"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>cart</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Orders />
          <div className="text-end mt-3">
            <Button variant="primary">checkout</Button>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Cart;