import React from 'react';
import { Card, Tag } from 'antd';
import { gsap } from 'gsap';

const TaskCard = ({ task }) => {
  const handleMouseEnter = (e) => {
    gsap.to(e.currentTarget, { y: -5, boxShadow: '0 5px 15px rgba(0,0,0,0.1)', duration: 0.3 });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.currentTarget, { y: 0, boxShadow: 'none', duration: 0.3 });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'red';
      case 'medium':
        return 'orange';
      case 'low':
        return 'green';
      default:
        return 'default';
    }
  };

  return (
    <Card
      hoverable
      style={{ marginBottom: '16px' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <p>{task.title}</p>
      <p>Due Date: {task.dueDate}</p>
      <Tag color={getPriorityColor(task.priority)}>{task.priority}</Tag>
    </Card>
  );
};

export default TaskCard;
