import React, { useState, forwardRef, useImperativeHandle, useContext } from 'react';
import { Modal, Form, Input, DatePicker, Select, Button } from 'antd';
import { gsap } from 'gsap';
import { TaskContext } from './TaskContext';
import dayjs from 'dayjs';

const { Option } = Select;

const TaskModal = forwardRef((props, ref) => {
  const [visible, setVisible] = useState(false);
  const { addTask } = useContext(TaskContext);
  const [form] = Form.useForm();

  useImperativeHandle(ref, () => ({
    showModal: () => {
      setVisible(true);
      gsap.fromTo('.ant-modal-wrap', { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
    },
  }));

  const handleCancel = () => {
    gsap.to('.ant-modal-wrap', { opacity: 0, scale: 0.5, duration: 0.5, ease: 'power2.in', onComplete: () => setVisible(false) });
  };

  const onFinish = (values) => {
    addTask({
      ...values,
      dueDate: values.dueDate.format('YYYY-MM-DD'),
      status: 'To Do',
    });
    handleCancel();
    form.resetFields();
  };

  return (
    <Modal
      title="Create Task"
      open={visible}
      onCancel={handleCancel}
      footer={null}
      destroyOnClose
    >
      <Form form={form} onFinish={onFinish}>
        <Form.Item label="Title" name="title" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Description" name="description">
          <Input.TextArea />
        </Form.Item>
        <Form.Item label="Due Date" name="dueDate" rules={[{ required: true }]}>
          <DatePicker />
        </Form.Item>
        <Form.Item label="Priority" name="priority" rules={[{ required: true }]}>
          <Select>
            <Option value="low">Low</Option>
            <Option value="medium">Medium</Option>
            <Option value="high">High</Option>
          </Select>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Create
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
});

export default TaskModal;
