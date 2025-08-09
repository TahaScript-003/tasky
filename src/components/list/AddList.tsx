import { PlusSquareOutlined } from '@ant-design/icons';
import { Button, Input, Modal } from 'antd'
import { useState } from 'react'
import { useLists } from '../../contexts/ListsContext';



const AddList = () => {
    const { lists, setLists } = useLists();
    const [title, setTitle] = useState<string>('')
    

    const [isModalOpen, setIsModalOpen] = useState(false);
    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleOk = () => {
        setIsModalOpen(false);
        setLists([...lists,{title:title}])
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const onChangeHandler = (e : React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        setTitle(e.target.value);
    }

    return (
        <>
            <Button type="primary" onClick={showModal}>
                Create New List
                <PlusSquareOutlined/>
            </Button>
            <Modal
                title="List Title"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Input onChange={onChangeHandler} />
            </Modal>
        </>
    );
}

export default AddList;
