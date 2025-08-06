import React, { useState, useEffect } from 'react';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);

  // Mock data with Ugandan staff names and details
  const staffData = {
    todayPresent: 24,
    totalStaff: 30,
    staffPerformance: [
      { name: 'Mukasa William', position: 'Branch Manager', sales: 450000, rating: 'Excellent' },
      { name: 'Namuwenge Sarah', position: 'Kitchen Supervisor', sales: 380000, rating: 'Good' },
      { name: 'Wasswa Denis', position: 'Counter Staff', sales: 320000, rating: 'Good' },
      { name: 'Nalweyiso Betty', position: 'Sales Lead', sales: 280000, rating: 'Good' },
      { name: 'Kizza Joseph', position: 'Service Staff', sales: 250000, rating: 'Improving' }
    ],
    recentShifts: [
      { id: '#KLA-001', staff: 'Babirye Agnes', shift: 'Morning', hours: 8, status: 'Present' },
      { id: '#KLA-002', staff: 'Ssekitoleko John', shift: 'Evening', hours: 8, status: 'On Leave' },
      { id: '#KLA-003', staff: 'Nakitto Grace', shift: 'Morning', hours: 8, status: 'Present' },
      { id: '#KLA-004', staff: 'Lubega Robert', shift: 'Evening', hours: 8, status: 'Present' },
      { id: '#KLA-005', staff: 'Namusisi Sarah', shift: 'Morning', hours: 8, status: 'Late' }
    ],
    branchLocations: [
      'Kampala Road Branch',
      'Entebbe Road Branch',
      'Ntinda Branch',
      'Kawempe Branch'
    ]
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        setPosts(data.slice(0, 5)); // Get first 5 posts
        setLoading(false);
      } catch (error) {
        console.error('Error fetching posts:', error);
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="bg-orange-600 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Akrama Juice Portal</h1>
            <div className="flex items-center space-x-4">
              <span className="text-white">Welcome, Mr. Mukasa</span>
              <button className="px-4 py-2 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-colors">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        {/* Dashboard Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Kampala Branch Dashboard</h2>
          <p className="text-gray-600 mt-2">Staff Performance Overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-gray-500 text-sm uppercase">Staff Present Today</h3>
            <p className="text-3xl font-bold text-gray-800">{staffData.todayPresent}/{staffData.totalStaff}</p>
            <span className="text-green-500 text-sm">80% Attendance Rate</span>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-gray-500 text-sm uppercase">Active Shifts</h3>
            <p className="text-3xl font-bold text-gray-800">2</p>
            <span className="text-blue-500 text-sm">Morning/Evening</span>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-gray-500 text-sm uppercase">Staff on Leave</h3>
            <p className="text-3xl font-bold text-gray-800">3</p>
            <span className="text-orange-500 text-sm">Approved Leave</span>
          </div>
        </div>

        {/* Top Performers Table */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Top Performing Staff</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Staff Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sales (UGX)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Performance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {staffData.staffPerformance.map((staff, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{staff.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{staff.position}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{staff.sales.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        staff.rating === 'Excellent' ? 'bg-green-100 text-green-800' :
                        staff.rating === 'Good' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {staff.rating}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Shifts Table */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Shifts</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Staff Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Shift</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hours</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {staffData.recentShifts.map((shift, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-orange-600">{shift.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{shift.staff}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{shift.shift}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{shift.hours}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        shift.status === 'Present' ? 'bg-green-100 text-green-800' :
                        shift.status === 'On Leave' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {shift.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Branch Locations */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-800">Branch Locations</h3>
            <button className="text-orange-600 hover:text-orange-700 text-sm font-medium">
              View All Branches →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {staffData.branchLocations.map((branch, index) => (
              <div key={index} className="flex items-center p-4 border rounded-lg">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                  <span className="text-orange-600 font-bold">{index + 1}</span>
                </div>
                <div className="ml-4">
                  <h4 className="text-sm font-medium text-gray-900">{branch}</h4>
                  <p className="text-sm text-gray-500">Active</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;