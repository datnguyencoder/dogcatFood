import React from 'react';
import { Menu, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { gsap } from 'gsap';

const Sidebar = () => {
  const handleMouseEnter = (e) => {
    gsap.to(e.currentTarget, { scale: 1.1, duration: 0.3 });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.3 });
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px', color: 'white', fontSize: '20px', fontWeight: 'bold' }}>
        TaskFlow
      </div>
      <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
        <Menu.Item key="1">Workspaces</Menu.Item>
        <Menu.Item key="2">Projects</Menu.Item>
      </Menu>
      <div style={{ marginTop: 'auto', padding: '16px' }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{ width: '100%' }}
        >
          New
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
