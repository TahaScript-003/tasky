import { List, Checkbox, Tag } from 'antd';
import type { CheckboxProps } from 'antd';
import { TaskType } from '../../types/task.type'
import { useEffect, useState } from 'react';

const onChange: CheckboxProps['onChange'] = (e) => {
    console.log(`checked = ${e.target.checked}`);
};

interface PropType {
    tasks: TaskType[]
    title: string
}

const TaskList = ({ tasks, title }: PropType) => {
    const [filteredTasks, setFilteredTasks] = useState<TaskType[]>([]);

    useEffect(() => {
        setFilteredTasks(tasks.filter(task => task.list_name === title))
    }, [tasks, title]);

    return (
        <div className='task-list'>
            <List
                className='bg-zinc-900 rounded-2xl'
                header={<h2 className='px-5 text-zinc-400 text-xl'>{title}</h2>}
            >
                {
                    filteredTasks.length !== 0 ?
                        filteredTasks.map(task => (
                            <List.Item>
                                <div className='w-full flex justify-between gap-5 px-5'>
                                    <Checkbox onChange={onChange} />
                                    <h2 className='text-zinc-300'>{task.title}</h2>
                                    <Tag color={task.priority === 'high' ?
                                        'success' : 'warning'}>{task.priority}</Tag>
                                </div>
                            </List.Item>
                        )) : (<List.Item>
                            <div className='w-full flex gap-5 px-5'>
                                <h2 className='text-zinc-300'>No Tasks Yet!</h2>
                            </div>
                        </List.Item>)

                }

            </List>

        </div>
    )
};


export default TaskList;