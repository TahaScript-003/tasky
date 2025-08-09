import { createContext, ReactNode, useEffect, useState, useContext } from "react";
import { supabase } from "../services/supabase";
import { TaskType } from '../types/task.type'


type TasksContextType = {
    tasks: TaskType[];
    setTasks: (tasks: TaskType[]) => void;
    loading: boolean;
    error: string | null;
    refreshTasks: () => Promise<void>;
}

type TasksProviderProps = {
    children: ReactNode;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider = ({ children }: TasksProviderProps) => {
    const [tasks, setTasks] = useState<TaskType[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const refreshTasks = async (): Promise<void> => {
        try {
            setLoading(true);
            setError(null);
            const { data, error: supabaseError } = await supabase
                .from('tasks')
                .select('*')
                .order('created_at', { ascending: false });
            
            if (supabaseError) {
                throw supabaseError;
            }
            
            setTasks(data || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch tasks');
            console.error('Error fetching tasks:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refreshTasks();
    }, []);

    return (
        <TasksContext.Provider value={{ tasks, setTasks, loading, error, refreshTasks }}>
            {children}
        </TasksContext.Provider>
    );
};

export const useTasks = (): TasksContextType => {
    const context = useContext(TasksContext);
    if (context === undefined) {
        throw new Error('useTasks must be used within a TasksProvider');
    }
    return context;
};