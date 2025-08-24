import React, { useState, useCallback } from 'react';

// Define the structure for a sub-task
interface SubTask {
  id: string;
  description: string;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Blocked';
}

// Define the structure for a main task
interface Task {
  id: string;
  title: string;
  subTasks: SubTask[];
}

// Helper to generate unique IDs
const generateUniqueId = () => Math.random().toString(36).substring(2, 11);

// SubTask Component: Renders an individual sub-task and allows status updates
interface SubTaskProps {
  subTask: SubTask;
  onStatusChange: (subTaskId: string, newStatus: SubTask['status']) => void;
}

const SubTaskItem: React.FC<SubTaskProps> = ({ subTask, onStatusChange }) => {
  const getStatusClasses = useCallback((status: SubTask['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-gray-200 text-gray-700';
      case 'In Progress':
        return 'bg-blue-200 text-blue-700 animate-pulse';
      case 'Completed':
        return 'bg-green-200 text-green-700';
      case 'Blocked':
        return 'bg-red-200 text-red-700';
      default:
        return 'bg-gray-200 text-gray-700';
    }
  }, []);

  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm mb-2 hover:shadow-md transition-shadow duration-300">
      <p className="text-gray-800 flex-grow mr-4">{subTask.description}</p>
      <select
        value={subTask.status}
        onChange={(e) => onStatusChange(subTask.id, e.target.value as SubTask['status'])}
        className={`px-3 py-1 text-sm font-medium rounded-full focus:outline-none focus:ring-2 focus:ring-opacity-75 ${getStatusClasses(subTask.status)}`}
      >
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
        <option value="Blocked">Blocked</option>
      </select>
    </div>
  );
};

// Main App Component
const App: React.FC = () => {
  const [taskInput, setTaskInput] = useState<string>('');
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [showWelcome, setShowWelcome] = useState<boolean>(true);

  // Predefined task templates for simplified planning
  const taskTemplates: { [key: string]: string[] } = {
    'todo list app': [
      'Define core features (add, delete, mark complete)',
      'Design user interface (HTML/CSS)',
      'Implement front-end logic (React components, state management)',
      'Set up basic data storage (local storage or mock API)',
      'Add input validation',
      'Implement task filtering (all, active, completed)',
      'Ensure responsive design',
      'Write unit tests for components',
      'Deploy application'
    ],
    'blog website': [
      'Define content structure (posts, categories, authors)',
      'Design database schema',
      'Set up backend API (Node.js/Express, database integration)',
      'Implement authentication and authorization',
      'Develop front-end (React for post display, creation, editing)',
      'Add markdown support for posts',
      'Implement search functionality',
      'Set up image upload/storage',
      'Configure deployment environment'
    ],
    'user authentication system': [
      'Choose authentication strategy (JWT, session-based)',
      'Design user model (username, password hash, roles)',
      'Implement user registration API endpoint',
      'Implement user login API endpoint',
      'Implement password hashing (bcrypt)',
      'Generate and validate JWT tokens',
      'Set up protected routes on backend',
      'Implement logout functionality',
      'Handle password reset flow'
    ],
  };

  const handlePlanTask = () => {
    if (!taskInput.trim()) {
      alert('Please enter a task description.');
      return;
    }

    setLoading(true);
    setShowWelcome(false);

    // Simulate API call delay
    setTimeout(() => {
      const lowerCaseInput = taskInput.toLowerCase();
      let subTaskDescriptions: string[];

      // Simple keyword matching for templates
      if (lowerCaseInput.includes('todo list') || lowerCaseInput.includes('to-do list')) {
        subTaskDescriptions = taskTemplates['todo list app'];
      } else if (lowerCaseInput.includes('blog')) {
        subTaskDescriptions = taskTemplates['blog website'];
      } else if (lowerCaseInput.includes('authentication') || lowerCaseInput.includes('auth')) {
        subTaskDescriptions = taskTemplates['user authentication system'];
      } else {
        // Generic plan if no specific template matches
        subTaskDescriptions = [
          'Understand problem requirements and scope',
          'Break down into high-level modules',
          'Design architecture for each module',
          'Implement core functionalities',
          'Develop user interface (if applicable)',
          'Write tests and perform debugging',
          'Refine and optimize performance',
          'Prepare for deployment'
        ];
      }

      const newSubTasks: SubTask[] = subTaskDescriptions.map(desc => ({
        id: generateUniqueId(),
        description: desc,
        status: 'Pending',
      }));

      setCurrentTask({
        id: generateUniqueId(),
        title: taskInput,
        subTasks: newSubTasks,
      });

      setLoading(false);
    }, 1500); // Simulate network delay
  };

  const handleStatusChange = useCallback((subTaskId: string, newStatus: SubTask['status']) => {
    setCurrentTask(prevTask => {
      if (!prevTask) return null;
      const updatedSubTasks = prevTask.subTasks.map(subTask =>
        subTask.id === subTaskId ? { ...subTask, status: newStatus } : subTask
      );
      return { ...prevTask, subTasks: updatedSubTasks };
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4 font-inter text-gray-900 flex items-center justify-center">
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <script src="https://cdn.tailwindcss.com"></script>

      <div className="w-full max-w-3xl bg-white rounded-xl shadow-2xl p-6 md:p-8 border border-gray-100">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center text-indigo-700 mb-6 tracking-tight">
          Traycer <span className="text-purple-600">Lite</span> AI
        </h1>
        <p className="text-center text-gray-600 mb-8 max-w-md mx-auto">
          Your personal AI planning layer. Input a task, get an actionable plan, and track its progress.
        </p>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handlePlanTask();
              }
            }}
            placeholder="e.g., Build a simple to-do list app"
            className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none transition duration-200 text-lg"
            aria-label="Enter your coding task"
          />
          <button
            onClick={handlePlanTask}
            disabled={loading}
            className="flex-shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
          >
            {loading ? 'Planning...' : 'Generate Plan'}
          </button>
        </div>

        {showWelcome && !currentTask && (
          <div className="text-center p-8 bg-indigo-50 rounded-lg border border-indigo-200 text-indigo-700">
            <h2 className="text-2xl font-semibold mb-3">Welcome! 👋</h2>
            <p className="text-lg">Enter a coding task above to see the AI planning layer in action.</p>
            <p className="text-md mt-2 text-indigo-600">Try "build a todo list app" or "create a blog website".</p>
          </div>
        )}

        {loading && (
          <div className="text-center p-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-500 mx-auto mb-4"></div>
            <p className="text-indigo-600 text-xl font-medium">Generating your plan...</p>
          </div>
        )}

        {!loading && currentTask && (
          <div className="mt-8 bg-gray-50 p-6 rounded-xl shadow-inner border border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-indigo-700 mb-5 border-b pb-3 border-gray-200">
              Task: {currentTask.title}
            </h2>
            <h3 className="text-xl font-semibold text-purple-600 mb-4">
              Detailed Plan:
            </h3>
            <div className="space-y-3">
              {currentTask.subTasks.length > 0 ? (
                currentTask.subTasks.map(subTask => (
                  <SubTaskItem
                    key={subTask.id}
                    subTask={subTask}
                    onStatusChange={handleStatusChange}
                  />
                ))
              ) : (
                <p className="text-gray-600">No sub-tasks generated for this input. Try a different one!</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
