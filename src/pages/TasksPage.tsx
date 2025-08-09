import { useLists } from '../contexts/ListsContext';
import TaskList from '../components/task/TaskList';
import { useTasks } from '../contexts/TasksContext';

const TasksPage = () => {
    const { lists } = useLists();
    const { tasks } = useTasks();
    // console.log(tasks);
    
    return (
        <div className='tasks-page'>
            <div className="container">
                <div className="grid grid-cols-4 gap-5">
                    {
                        lists.map((list,index) => (
                            <TaskList key={index} tasks={tasks} title={list.title} />
                        ))
                    }

                </div>
            </div>
        </div>
    );
}

export default TasksPage;
