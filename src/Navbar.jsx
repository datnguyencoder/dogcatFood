import React from 'react';
import { Input, Badge, Avatar, Switch } from 'antd';
import { BellOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons';
import { gsap } from 'gsap';

const { Search } = Input;

const Navbar = () => {
  const handleBellEnter = (e) => {
    gsap.to(e.currentTarget, { rotation: 15, duration: 0.1, yoyo: true, repeat: 5 });
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px' }}>
      <Search placeholder="Search..." style={{ width: 300 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <Badge count={5}>
          <BellOutlined style={{ fontSize: '20px' }} onMouseEnter={handleBellEnter} />
        </Badge>
        <SettingOutlined style={{ fontSize: '20px' }} />
        <Avatar icon={<UserOutlined />} />
        <Switch
          checkedChildren="Dark"
          unCheckedChildren="Light"
          onChange={() => {
            // This will be handled by the useTheme hook in App.js
          }}
        />
      </div>
    </div>
  );
};

export default Navbar;
