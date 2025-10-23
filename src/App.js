import React from 'react';
import { Layout, ConfigProvider, theme } from 'antd';
import { BrowserRouter as Router } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import TaskBoard from './TaskBoard';
import FloatingButton from './FloatingButton';
import TaskModal from './TaskModal';
import { useTheme } from './useTheme';
import './App.css';

const { Header, Sider, Content } = Layout;

const App = () => {
  const [currentTheme, toggleTheme] = useTheme();
  const { defaultAlgorithm, darkAlgorithm } = theme;
  const modalRef = React.useRef();

  return (
    <ConfigProvider
      theme={{
        algorithm: currentTheme === 'light' ? defaultAlgorithm : darkAlgorithm,
      }}
    >
      <Router>
        <Layout style={{ minHeight: '100vh' }}>
          <Sider>
            <Sidebar />
          </Sider>
          <Layout>
            <Header style={{ padding: 0, background: '#fff' }}>
              <Navbar />
            </Header>
            <Content style={{ margin: '24px 16px 0' }}>
              <TaskBoard />
            </Content>
          </Layout>
          <FloatingButton onClick={() => modalRef.current.showModal()} />
          <TaskModal ref={modalRef} />
        </Layout>
      </Router>
    </ConfigProvider>
  );
};

export default App;
