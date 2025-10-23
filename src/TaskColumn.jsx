import React from 'react';
import { Card, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import TaskCard from './TaskCard';

const TaskColumn = ({ title, tasks }) => {
  return (
    <Card title={title}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
      <Button icon={<PlusOutlined />} style={{ width: '100%', marginTop: '16px' }}>
        Add Task
      </Button>
    </Card>
  );
};

export default TaskColumn;
