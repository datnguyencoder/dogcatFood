import React from 'react';
import { Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { gsap } from 'gsap';

const FloatingButton = ({ onClick }) => {
  const handleMouseEnter = (e) => {
    gsap.to(e.currentTarget, { rotation: 360, scale: 1.2, duration: 0.5 });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.currentTarget, { rotation: 0, scale: 1, duration: 0.5 });
  };

  return (
    <Button
      type="primary"
      shape="circle"
      icon={<PlusOutlined />}
      size="large"
      style={{ position: 'fixed', bottom: '40px', right: '40px' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      aria-label="Add Task"
    />
  );
};

export default FloatingButton;
