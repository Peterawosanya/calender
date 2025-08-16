import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowLeft } from 'lucide-react';

interface CalendarProps {
  onClose?: () => void;
  selectedDate?: Date;
  onDateSelect?: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ 
  onClose, 
  selectedDate = new Date(2023, 10, 16), // November 16, 2023
  onDateSelect 
}) => {
  const [currentDate, setCurrentDate] = useState(new Date(2023, 10, 1)); // November 2023

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['SUN', 'MON', 'TUE', 'WED', 'THURS', 'FRI', 'SAT'];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const getNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    
    const days = [];
    
    
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const daysInPrevMonth = getDaysInMonth(new Date(prevYear, prevMonth, 1));
    
    for (let i = firstDay - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      days.push({
        day,
        isCurrentMonth: false,
        isPrevMonth: true,
        date: new Date(prevYear, prevMonth, day)
      });
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        day,
        isCurrentMonth: true,
        isPrevMonth: false,
        date: new Date(year, month, day)
      });
    }
    
    
    const remainingSlots = 42 - days.length; 
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    
    for (let day = 1; day <= remainingSlots; day++) {
      days.push({
        day,
        isCurrentMonth: false,
        isPrevMonth: false,
        date: new Date(nextYear, nextMonth, day)
      });
    }
    
    return days;
  };

  const isSelectedDate = (date: Date) => {
    return selectedDate && 
           date.getDate() === selectedDate.getDate() &&
           date.getMonth() === selectedDate.getMonth() &&
           date.getFullYear() === selectedDate.getFullYear();
  };

  const handleDateClick = (date: Date) => {
    if (onDateSelect) {
      onDateSelect(date);
    }
  };

  const calendarDays = generateCalendarDays();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-900 rounded-lg shadow-2xl w-full max-w-sm mx-auto">
       
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose}
              className="text-gray-300 hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <h2 className="text-white text-lg font-medium">Calendar</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-300 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        
        <div className="flex items-center justify-between p-4">
          <button 
            onClick={getPreviousMonth}
            className="text-gray-300 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <h3 className="text-white text-lg font-medium">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h3>
          <button 
            onClick={getNextMonth}
            className="text-gray-300 hover:text-white transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        
        <div className="px-4 pb-4">
          
          <div className="grid grid-cols-7 gap-1 mb-2">
            {dayNames.map((day) => (
              <div key={day} className="text-center text-gray-400 text-xs font-medium py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((dayObj, index) => {
              const isSelected = isSelectedDate(dayObj.date);
              const isToday = dayObj.isCurrentMonth && 
                             dayObj.date.toDateString() === new Date().toDateString();
              
              return (
                <button
                  key={index}
                  onClick={() => handleDateClick(dayObj.date)}
                  className={`
                    h-10 flex items-center justify-center text-sm rounded-lg transition-all duration-200
                    ${isSelected 
                      ? 'bg-blue-600 text-white' 
                      : dayObj.isCurrentMonth
                        ? 'text-white hover:bg-gray-700'
                        : 'text-gray-500 hover:bg-gray-800'
                    }
                    ${isToday && !isSelected ? 'ring-1 ring-gray-500' : ''}
                  `}
                >
                  <span className="font-medium">
                    {dayObj.day}
                    {!dayObj.isCurrentMonth && !dayObj.isPrevMonth && dayObj.day === 1 && 
                      <span className="ml-1 text-xs opacity-60">
                        DEC
                      </span>
                    }
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        
        <div className="px-4 pb-4">
          <div className="grid grid-cols-7 gap-1 mt-2">
            {[2, 3, 4, 5, 6, 7, 8].map((day) => (
              <button
                key={day}
                onClick={() => handleDateClick(new Date(2023, 11, day))}
                className="h-10 flex items-center justify-center text-sm text-gray-500 hover:bg-gray-800 rounded-lg transition-colors"
              >
                {day}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1 mt-1">
            {[9, 10, 11, 12, 13, 14, 15].map((day) => (
              <button
                key={day}
                onClick={() => handleDateClick(new Date(2023, 11, day))}
                className="h-10 flex items-center justify-center text-sm text-gray-500 hover:bg-gray-800 rounded-lg transition-colors"
              >
                {day}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;