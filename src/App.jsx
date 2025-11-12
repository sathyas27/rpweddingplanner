import React, { useState, useEffect } from 'react';
import { Download, Users, Calendar, CheckCircle, Clock, PieChart, Plus, Trash2, Edit2, Save } from 'lucide-react';

const IndianWeddingPlanner = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [budget, setBudget] = useState({
    venue: 15000,
    catering: 20000,
    decoration: 8000,
    photography: 5000,
    outfits: 10000,
    jewelry: 12000,
    entertainment: 4000,
    invitations: 2000,
    other: 4000
  });

  const [guestList, setGuestList] = useState([
    { id: 1, name: 'Sample Guest 1', side: 'Bride', rsvp: 'Confirmed', contact: '+44 7700 900000' },
    { id: 2, name: 'Sample Guest 2', side: 'Groom', rsvp: 'Pending', contact: '+44 7700 900001' }
  ]);

  const [events, setEvents] = useState({
    mainWedding: { date: '2024-12-15', venue: 'Grand Palace Hotel', guests: 300, status: 'pending' },
    reception: { date: '2024-12-15', venue: 'Grand Palace Hotel', guests: 300, status: 'pending' },
    haldi: { date: '2024-12-13', venue: 'Home', guests: 50, status: 'pending' },
    mehndi: { date: '2024-12-13', venue: 'Garden Venue', guests: 100, status: 'pending' },
    sangeet: { date: '2024-12-14', venue: 'Banquet Hall', guests: 200, status: 'pending' }
  });

  const [tasks, setTasks] = useState([
    { id: 1, task: 'Book venue', category: 'Venue', status: 'completed', dueDate: '2024-11-01' },
    { id: 2, task: 'Finalize menu', category: 'Catering', status: 'pending', dueDate: '2024-11-15' },
    { id: 3, task: 'Send invitations', category: 'Invitations', status: 'pending', dueDate: '2024-11-20' },
    { id: 4, task: 'Book photographer', category: 'Photography', status: 'completed', dueDate: '2024-10-15' }
  ]);

  const [newGuest, setNewGuest] = useState({ name: '', side: 'Bride', rsvp: 'Pending', contact: '' });
  const [newTask, setNewTask] = useState({ task: '', category: 'Venue', status: 'pending', dueDate: '' });

  const totalBudget = budget ? Object.values(budget).reduce((a, b) => a + b, 0) : 0;

  const addGuest = () => {
    if (newGuest.name) {
      setGuestList([...guestList, { ...newGuest, id: Date.now() }]);
      setNewGuest({ name: '', side: 'Bride', rsvp: 'Pending', contact: '' });
    }
  };

  const deleteGuest = (id) => {
    setGuestList(guestList.filter(g => g.id !== id));
  };

  const addTask = () => {
    if (newTask.task) {
      setTasks([...tasks, { ...newTask, id: Date.now() }]);
      setNewTask({ task: '', category: 'Venue', status: 'pending', dueDate: '' });
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleTaskStatus = (id) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t
    ));
  };

  const updateEventStatus = (eventKey, status) => {
    setEvents({ ...events, [eventKey]: { ...events[eventKey], status } });
  };

  const exportToExcel = () => {
    let csvContent = "Wedding Planning Spreadsheet\n\n";
    
    csvContent += "BUDGET BREAKDOWN\n";
    csvContent += "Category,Amount (GBP)\n";
    Object.entries(budget).forEach(([key, value]) => {
      csvContent += `${key.charAt(0).toUpperCase() + key.slice(1)},£${value}\n`;
    });
    csvContent += `Total,£${totalBudget}\n\n`;

    csvContent += "GUEST LIST\n";
    csvContent += "Name,Side,RSVP,Contact\n";
    guestList.forEach(guest => {
      csvContent += `${guest.name},${guest.side},${guest.rsvp},${guest.contact}\n`;
    });
    csvContent += `\nTotal Guests: ${guestList.length}\n\n`;

    csvContent += "EVENTS SCHEDULE\n";
    csvContent += "Event,Date,Venue,Guests,Status\n";
    Object.entries(events).forEach(([key, value]) => {
      const eventName = key.replace(/([A-Z])/g, ' $1').trim();
      csvContent += `${eventName},${value.date},${value.venue},${value.guests},${value.status}\n`;
    });
    csvContent += "\n";

    csvContent += "TASKS\n";
    csvContent += "Task,Category,Status,Due Date\n";
    tasks.forEach(task => {
      csvContent += `${task.task},${task.category},${task.status},${task.dueDate}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'indian-wedding-planner.csv';
    a.click();
  };

  const PieChart = ({ data }) => {
    if (!data) return null;
    const total = Object.values(data).reduce((a, b) => a + b, 0);
    if (total === 0) return <div className="text-gray-500">No budget data available</div>;
    let currentAngle = 0;
    const colors = ['#FFB6C1', '#E6B8E6', '#DDA0DD', '#B0C4DE', '#87CEEB', '#B0E0E6', '#98D8C8', '#C1E1C1', '#F0E68C'];

    return (
      <div className="flex items-center gap-8">
        <svg width="200" height="200" viewBox="0 0 200 200">
          {Object.entries(data).map(([key, value], index) => {
            const percentage = (value / total) * 100;
            const angle = (percentage / 100) * 360;
            const startAngle = currentAngle;
            const endAngle = currentAngle + angle;
            
            const x1 = 100 + 80 * Math.cos((startAngle - 90) * Math.PI / 180);
            const y1 = 100 + 80 * Math.sin((startAngle - 90) * Math.PI / 180);
            const x2 = 100 + 80 * Math.cos((endAngle - 90) * Math.PI / 180);
            const y2 = 100 + 80 * Math.sin((endAngle - 90) * Math.PI / 180);
            
            const largeArc = angle > 180 ? 1 : 0;
            const path = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`;
            
            currentAngle += angle;
            
            return <path key={key} d={path} fill={colors[index]} opacity="0.9" />;
          })}
        </svg>
        <div className="flex flex-col gap-2">
          {Object.entries(data).map(([key, value], index) => (
            <div key={key} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: colors[index] }}></div>
              <span className="text-sm">
                {key.charAt(0).toUpperCase() + key.slice(1)}: £{value} ({((value / total) * 100).toFixed(1)}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 p-6" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.05'%3E%3Cpath d='M50 20 Q60 30 50 40 Q40 30 50 20' fill='%23db2777'/%3E%3Cpath d='M50 40 Q60 50 50 60 Q40 50 50 40' fill='%23db2777'/%3E%3Cpath d='M40 30 Q30 40 40 50 Q50 40 40 30' fill='%23db2777'/%3E%3Cpath d='M60 30 Q70 40 60 50 Q50 40 60 30' fill='%23db2777'/%3E%3Ccircle cx='50' cy='40' r='3' fill='%23fbbf24'/%3E%3C/g%3E%3C/svg%3E")`,
      backgroundSize: '100px 100px'
    }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border-t-4 border-pink-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 20 Q60 30 50 40 Q40 30 50 20" fill="#f472b6"/>
              <path d="M50 40 Q60 50 50 60 Q40 50 50 40" fill="#f472b6"/>
              <path d="M40 30 Q30 40 40 50 Q50 40 40 30" fill="#f472b6"/>
              <path d="M60 30 Q70 40 60 50 Q50 40 60 30" fill="#f472b6"/>
              <circle cx="50" cy="40" r="3" fill="#fbbf24"/>
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 w-24 h-24 opacity-10">
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 20 Q60 30 50 40 Q40 30 50 20" fill="#c084fc"/>
              <path d="M50 40 Q60 50 50 60 Q40 50 50 40" fill="#c084fc"/>
              <circle cx="50" cy="40" r="3" fill="#fbbf24"/>
            </svg>
          </div>
          <div className="flex items-center justify-between relative z-10">
            <div>
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
                🌸 Wedding Planner 🌺
              </h1>
              <p className="text-gray-600 mt-2">Comprehensive Planning & Budget Tracker</p>
            </div>
            <button
              onClick={exportToExcel}
              className="flex items-center gap-2 bg-gradient-to-r from-pink-300 to-rose-300 text-white px-6 py-3 rounded-full hover:from-pink-400 hover:to-rose-400 transition-all shadow-lg"
            >
              <Download size={20} />
              Download Excel
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-xl mb-6">
          <div className="flex flex-wrap border-b border-pink-100">
            {[
              { id: 'overview', label: 'Overview', icon: PieChart },
              { id: 'guestlist', label: 'Guest List', icon: Users },
              { id: 'events', label: 'Events', icon: Calendar },
              { id: 'completed', label: 'Completed', icon: CheckCircle },
              { id: 'pending', label: 'Pending', icon: Clock }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'border-b-4 border-pink-300 text-pink-400 bg-pink-50'
                    : 'text-gray-500 hover:text-pink-300 hover:bg-pink-50'
                }`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-pink-200 to-pink-300 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 opacity-20">
                  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 20 Q60 30 50 40 Q40 30 50 20" fill="white"/>
                    <path d="M50 40 Q60 50 50 60 Q40 50 50 40" fill="white"/>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2 relative z-10">Total Budget</h3>
                <p className="text-4xl font-bold relative z-10">£{totalBudget.toLocaleString()}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-200 to-purple-300 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 opacity-20">
                  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="30" r="8" fill="white"/>
                    <path d="M35 50 Q35 40 50 40 Q65 40 65 50" fill="white"/>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2 relative z-10">Total Guests</h3>
                <p className="text-4xl font-bold relative z-10">{guestList.length}</p>
              </div>
              <div className="bg-gradient-to-br from-rose-200 to-rose-300 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 opacity-20">
                  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="25" fill="none" stroke="white" strokeWidth="3"/>
                    <path d="M40 50 L48 58 L65 38" stroke="white" strokeWidth="3" fill="none"/>
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-2 relative z-10">Tasks Completed</h3>
                <p className="text-4xl font-bold relative z-10">
                  {tasks.filter(t => t.status === 'completed').length}/{tasks.length}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-pink-100">
              <h2 className="text-2xl font-bold text-gray-700 mb-6 flex items-center gap-2">
                <PieChart size={24} className="text-pink-400" />
                Budget Breakdown
              </h2>
              <PieChart data={budget} />
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border border-pink-100">
              <h2 className="text-2xl font-bold text-gray-700 mb-4">Budget Details</h2>
              <div className="space-y-3">
                {budget && Object.entries(budget).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl border border-pink-100">
                    <span className="font-semibold capitalize text-gray-700">{key}</span>
                    <input
                      type="number"
                      value={value}
                      onChange={(e) => setBudget({ ...budget, [key]: Number(e.target.value) })}
                      className="w-32 px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-pink-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Guest List Tab */}
        {activeTab === 'guestlist' && (
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-pink-100">
            <h2 className="text-2xl font-bold text-gray-700 mb-6 flex items-center gap-2">
              <Users size={24} className="text-pink-400" />
              Guest List
            </h2>
            
            <div className="mb-6 p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl border border-pink-100">
              <h3 className="font-semibold mb-3 text-gray-700">Add New Guest</h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                <input
                  type="text"
                  placeholder="Name"
                  value={newGuest.name}
                  onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })}
                  className="px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                />
                <select
                  value={newGuest.side}
                  onChange={(e) => setNewGuest({ ...newGuest, side: e.target.value })}
                  className="px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                >
                  <option>Bride</option>
                  <option>Groom</option>
                </select>
                <select
                  value={newGuest.rsvp}
                  onChange={(e) => setNewGuest({ ...newGuest, rsvp: e.target.value })}
                  className="px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                >
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Declined</option>
                </select>
                <input
                  type="text"
                  placeholder="Contact"
                  value={newGuest.contact}
                  onChange={(e) => setNewGuest({ ...newGuest, contact: e.target.value })}
                  className="px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                />
                <button
                  onClick={addGuest}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-300 to-rose-300 text-white px-4 py-2 rounded-full hover:from-pink-400 hover:to-rose-400 shadow-md"
                >
                  <Plus size={20} />
                  Add
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-pink-100 to-purple-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-gray-700">Name</th>
                    <th className="px-4 py-3 text-left text-gray-700">Side</th>
                    <th className="px-4 py-3 text-left text-gray-700">RSVP</th>
                    <th className="px-4 py-3 text-left text-gray-700">Contact</th>
                    <th className="px-4 py-3 text-left text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {guestList.map((guest, index) => (
                    <tr key={guest.id} className={index % 2 === 0 ? 'bg-white' : 'bg-pink-50'}>
                      <td className="px-4 py-3">{guest.name}</td>
                      <td className="px-4 py-3">{guest.side}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          guest.rsvp === 'Confirmed' ? 'bg-green-100 text-green-700' :
                          guest.rsvp === 'Declined' ? 'bg-rose-100 text-rose-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {guest.rsvp}
                        </span>
                      </td>
                      <td className="px-4 py-3">{guest.contact}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => deleteGuest(guest.id)}
                          className="text-rose-400 hover:text-rose-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            {events && Object.entries(events).map(([key, event]) => (
              <div key={key} className="bg-white rounded-2xl shadow-xl p-6 border border-pink-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 opacity-5">
                  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 20 Q60 30 50 40 Q40 30 50 20" fill="#f472b6"/>
                    <path d="M50 40 Q60 50 50 60 Q40 50 50 40" fill="#f472b6"/>
                    <path d="M40 30 Q30 40 40 50 Q50 40 40 30" fill="#f472b6"/>
                    <path d="M60 30 Q70 40 60 50 Q50 40 60 30" fill="#f472b6"/>
                  </svg>
                </div>
                <div className="flex items-center justify-between mb-4 relative z-10">
                  <h3 className="text-2xl font-bold text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </h3>
                  <button
                    onClick={() => updateEventStatus(key, event.status === 'completed' ? 'pending' : 'completed')}
                    className={`px-4 py-2 rounded-full font-semibold ${
                      event.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {event.status === 'completed' ? 'Completed' : 'Pending'}
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={event.date}
                      onChange={(e) => setEvents({
                        ...events,
                        [key]: { ...event, date: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Venue</label>
                    <input
                      type="text"
                      value={event.venue}
                      onChange={(e) => setEvents({
                        ...events,
                        [key]: { ...event, venue: e.target.value }
                      })}
                      className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Expected Guests</label>
                    <input
                      type="number"
                      value={event.guests}
                      onChange={(e) => setEvents({
                        ...events,
                        [key]: { ...event, guests: Number(e.target.value) }
                      })}
                      className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Completed Tab */}
        {activeTab === 'completed' && (
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-pink-100">
            <h2 className="text-2xl font-bold text-gray-700 mb-6 flex items-center gap-2">
              <CheckCircle size={24} className="text-green-400" />
              Completed Tasks
            </h2>
            <div className="space-y-3">
              {tasks.filter(t => t.status === 'completed').map((task) => (
                <div key={task.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-l-4 border-green-300">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="text-green-400" size={24} />
                    <div>
                      <p className="font-semibold text-gray-700">{task.task}</p>
                      <p className="text-sm text-gray-600">{task.category} • Due: {task.dueDate}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleTaskStatus(task.id)}
                      className="px-3 py-1 bg-gradient-to-r from-yellow-200 to-yellow-300 text-gray-700 rounded-full hover:from-yellow-300 hover:to-yellow-400"
                    >
                      Mark Pending
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-rose-400 hover:text-rose-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pending Tab */}
        {activeTab === 'pending' && (
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-pink-100">
            <h2 className="text-2xl font-bold text-gray-700 mb-6 flex items-center gap-2">
              <Clock size={24} className="text-yellow-400" />
              Pending Tasks
            </h2>
            
            <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl border border-yellow-100">
              <h3 className="font-semibold mb-3 text-gray-700">Add New Task</h3>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                <input
                  type="text"
                  placeholder="Task description"
                  value={newTask.task}
                  onChange={(e) => setNewTask({ ...newTask, task: e.target.value })}
                  className="md:col-span-2 px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                />
                <select
                  value={newTask.category}
                  onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                  className="px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                >
                  <option>Venue</option>
                  <option>Catering</option>
                  <option>Decoration</option>
                  <option>Photography</option>
                  <option>Invitations</option>
                  <option>Other</option>
                </select>
                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  className="px-3 py-2 border border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-300"
                />
                <button
                  onClick={addTask}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-300 to-rose-300 text-white px-4 py-2 rounded-full hover:from-pink-400 hover:to-rose-400 shadow-md"
                >
                  <Plus size={20} />
                  Add
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {tasks.filter(t => t.status === 'pending').map((task) => (
                <div key={task.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl border-l-4 border-yellow-300">
                  <div className="flex items-center gap-3">
                    <Clock className="text-yellow-400" size={24} />
                    <div>
                      <p className="font-semibold text-gray-700">{task.task}</p>
                      <p className="text-sm text-gray-600">{task.category} • Due: {task.dueDate}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleTaskStatus(task.id)}
                      className="px-3 py-1 bg-gradient-to-r from-green-200 to-green-300 text-gray-700 rounded-full hover:from-green-300 hover:to-green-400"
                    >
                      Complete
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-rose-400 hover:text-rose-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IndianWeddingPlanner;