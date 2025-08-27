"Useclient"

import React from 'react';
import { Row, Col } from 'antd';

const GridQuiz = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: '#000000', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#00FFFF', textShadow: '0 0 10px #00FFFF, 0 0 20px #00FFFF' }}>Ant Design Grid Quiz</h1>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={6}>
          <div style={{ backgroundColor: '#FF00FF', padding: '20px', textAlign: 'center', borderRadius: '8px', color: 'white', fontWeight: 'bold', fontSize: '1.2em', boxShadow: '0 0 10px #FF00FF' }}>
            Column 1
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div style={{ backgroundColor: '#FFFF00', padding: '20px', textAlign: 'center', borderRadius: '8px', color: '#333', fontWeight: 'bold', fontSize: '1.2em', boxShadow: '0 0 10px #FFFF00' }}>
            Column 2
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div style={{ backgroundColor: '#00FF00', padding: '20px', textAlign: 'center', borderRadius: '8px', color: '#333', fontWeight: 'bold', fontSize: '1.2em', boxShadow: '0 0 10px #00FF00' }}>
            Column 3
          </div>
        </Col>
        <Col xs={24} md={6}>
          <div style={{ backgroundColor: '#FF4500', padding: '20px', textAlign: 'center', borderRadius: '8px', color: 'white', fontWeight: 'bold', fontSize: '1.2em', boxShadow: '0 0 10px #FF4500' }}>
            Column 4
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default GridQuiz;