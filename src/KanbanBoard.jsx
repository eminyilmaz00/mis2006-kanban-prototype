import useStore from './store';

const KanbanBoard = () => {
  // Pulling our tasks and the move function from the global Zustand store
  const { tasks, moveTask } = useStore();

  // The three columns we need for the project
  const columns = ['To Do', 'In Progress', 'Done'];

  return (
    <div style={{ display: 'flex', gap: '20px', marginTop: '20px', alignItems: 'flex-start' }}>
      {columns.map((columnStatus) => (
        <div 
          key={columnStatus} 
          style={{ 
            flex: 1, 
            backgroundColor: '#f4f5f7', 
            padding: '15px', 
            borderRadius: '8px',
            minHeight: '300px'
          }}
        >
          <h3 style={{ borderBottom: '2px solid #ddd', paddingBottom: '10px' }}>
            {columnStatus}
          </h3>
          
          {/* Filter tasks so they only show up in their matching column */}
          {tasks
            .filter((task) => task.status === columnStatus)
            .map((task) => (
              <div 
                key={task.id} 
                style={{ 
                  backgroundColor: 'white', 
                  padding: '15px', 
                  marginTop: '10px', 
                  borderRadius: '6px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
              >
                <h4 style={{ margin: '0 0 10px 0' }}>{task.title}</h4>
                
                {/* Buttons to move the tasks */}
                <div style={{ display: 'flex', gap: '5px' }}>
                  {columnStatus === 'To Do' && (
                    <button onClick={() => moveTask(task.id, 'In Progress')} style={{ padding: '5px', cursor: 'pointer' }}>
                      Start Work
                    </button>
                  )}
                  {columnStatus === 'In Progress' && (
                    <button onClick={() => moveTask(task.id, 'Done')} style={{ padding: '5px', cursor: 'pointer' }}>
                      Finish Task
                    </button>
                  )}
                  {columnStatus === 'Done' && (
                    <span style={{ color: 'green', fontWeight: 'bold' }}>✓ Completed</span>
                  )}
                </div>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;