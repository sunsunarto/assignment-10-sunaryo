import React from 'react';
import { Row, Col, Button } from 'antd';

const GridResponsive = () => {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} md={12}>
        <div style={{ padding: '16px', background: '#f0f2f5', textAlign: 'center' }}>
          <h2>Welcome</h2>
        </div>
      </Col>
      <Col xs={24} md={12}>
        <div style={{ padding: '16px', background: '#fafafa', textAlign: 'center' }}>
          <Button type="primary">Click Me</Button>
        </div>
      </Col>
    </Row>
  );
};

export default GridResponsive;
