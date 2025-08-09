import { useState } from 'react';
import { Button, Calendar } from 'antd';
import type { CalendarProps } from 'antd';
import type { Dayjs } from 'dayjs';

const onPanelChange = (value: Dayjs, mode: CalendarProps<Dayjs>['mode']) => {
    console.log(value.format('YYYY-MM-DD'), mode);
};

const TaskCalendar = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false)

    const handleOpen = () => {
        setIsOpen(!isOpen)
    }

    return (
        <>
            <Button className='bg-zinc-800! text-zinc-300! border-none!' onClick={handleOpen}>Calendar</Button>
            {
                isOpen && (
                    <div className='absolute top-10 z-10' >
                        <Calendar fullscreen={false} onPanelChange={onPanelChange} />
                    </div>
                )
            }
        </>
    );
};

export default TaskCalendar;