import React from 'react';
import { Row, Col, Button } from 'antd';

const GridResponsive = () => {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} md={12}>
        <div style={{ padding: '16px', background: 'red', textAlign: 'center' }}>
          <h2 style={{ color : 'white' }}>Welcome</h2>
        </div>
      </Col>
      <Col xs={24} md={12}>
        <div style={{ padding: '16px', background: 'blue', textAlign: 'center' }}>
          <Button type="primary">Click Me</Button>
        </div>
      </Col>
    </Row>
  );
};

export default GridResponsive;
