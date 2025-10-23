import React, { useContext } from 'react';
import { Row, Col } from 'antd';
import TaskColumn from './TaskColumn';
import { TaskContext } from './TaskContext';

const TaskBoard = () => {
  const { tasks } = useContext(TaskContext);

  const getTasksByStatus = (status) => {
    return tasks.filter((task) => task.status === status);
  };

  return (
    <Row gutter={16}>
      <Col span={8}>
        <TaskColumn title="To Do" tasks={getTasksByStatus('To Do')} />
      </Col>
      <Col span={8}>
        <TaskColumn title="In Progress" tasks={getTasksByStatus('In Progress')} />
      </Col>
      <Col span={8}>
        <TaskColumn title="Done" tasks={getTasksByStatus('Done')} />
      </Col>
    </Row>
  );
};

export default TaskBoard;
