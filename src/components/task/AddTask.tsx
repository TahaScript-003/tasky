import { useEffect, useState } from 'react';
import { PlusSquareOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal, Select, FormProps } from 'antd';
import { supabase } from '../../services/supabase'
import TaskCalendar from './TaskCalendar';

type FieldType = {
  title?: string
  description?: string
  remember?: string
  priority?: string
  category?: string
  list_name?: string
};

type listNameType = {
  list_name: string
}

const AddTask = () => {
  const [listsNames, setListNames] = useState<listNameType[] | null>(null);

  useEffect(() => {

    (async () => {
      const { data } = await supabase
        .from('tasks')
        .select('list_name');
      setListNames(data);
    })()


  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
    const response = await supabase.from('tasks').insert({ ...values, completed: true })
    console.log(response);
    setIsModalOpen(false);
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Create
        <PlusSquareOutlined />
      </Button>
      <Modal
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={false}
      >

        <Form
          initialValues={{ remember: true }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item>

            <TaskCalendar />
          </Form.Item>

          <Form.Item<FieldType>
            label="Title"
            name="title"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType>
            label="Description"
            name="description"
            rules={[{ required: true }]}
          >
            <Input.TextArea />
          </Form.Item>
          <Form.Item<FieldType>
            label="Priority"
            name="priority"
            rules={[{ required: true }]}

          >
            <Select options={[
              { value: 'high', label: 'High' },
              { value: 'medium', label: 'Medium' },
              { value: 'low', label: 'Low' }]} >
            </Select>
          </Form.Item>
          <Form.Item<FieldType>
            label="Category"
            name="category"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType>
            label="List Name"
            name="list_name"
            rules={[{ required: true }]}

          >
            <Select options={listsNames?.map((listName,index) => (
              {key:index, value:listName?.list_name, label:listName?.list_name}
            ))
            }>
            </Select>
          </Form.Item>



          <Form.Item className='flex justify-end' label={null}>
            <Button type="primary" htmlType="submit">
              Save
            </Button>
          </Form.Item>
        </Form>
      </Modal >
    </>
  );
};

export default AddTask;