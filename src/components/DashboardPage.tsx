import DashLayout from '../layout/DashLayout';

const alertData = [
  {
    time: "5:22 AM",
    alert: "Unauthorized Access",
    status: "Pending",
    bgColor: "bg-blue-200"
  },
  {
    time: "9:22 AM",
    alert: "Intruder Detection",
    status: "Resolved",
    bgColor: "bg-blue-100"
  },
  {
    time: "11:22 AM",
    alert: "Intruder Detection",
    status: "Resolved",
    bgColor: "bg-blue-100"
  }
];  

const DashboardPage = () => {
  return (
      <DashLayout>
        <main className="flex-1 bg-white p-8 relative m-[-25px]">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Dashboard</h1>
        <div className="flex gap-8 mb-8">
          <div className="flex-1 bg-gray-200 rounded-lg flex flex-col items-center justify-center py-6">
            <div className="text-lg font-semibold text-gray-700 mb-2">Total Alerts</div>
            <div className="text-3xl font-bold">12</div>
          </div>
          <div className="flex-1 bg-gray-200 rounded-lg flex flex-col items-center justify-center py-6">
            <div className="text-lg font-semibold text-gray-700 mb-2">Open</div>
            <div className="text-3xl font-bold">4</div>
          </div>
          <div className="flex-1 bg-gray-200 rounded-lg flex flex-col items-center justify-center py-6">
            <div className="text-lg font-semibold text-gray-700 mb-2">Resolved</div>
            <div className="text-3xl font-bold">8</div>
          </div>
        </div>
        <div className="bg-white border rounded-lg p-6 mb-8">
          <div className="font-bold text-xl mb-4">Alerts Overview</div>
          <div className="flex items-center gap-8">
            <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-blue-400 to-blue-200 flex items-center justify-center">
              <svg width="90" height="90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="#fff" />
                <path d="M18 2 a 16 16 0 0 1 0 32" fill="none" stroke="#3b82f6" strokeWidth="4" />
                <path d="M18 2 a 16 16 0 1 0 16 16" fill="none" stroke="#60a5fa" strokeWidth="4" />
              </svg>
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500 inline-block"></span>
                <span>Open</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-200 inline-block"></span>
                <span>Resolved</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white border rounded-lg">
          <div className="font-semibold text-lg px-6 py-4 border-b">Recent Alerts</div>

          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-sm">
                <th className="px-6 py-2">Time</th>
                <th className="px-6 py-2">Alert</th>
                <th className="px-6 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {alertData.map((item, index) => (
                <tr key={index} className={`${item.bgColor} text-blue-900 font-semibold`}>
                  <td className="px-6 py-2">{item.time}</td>
                  <td className="px-6 py-2">{item.alert}</td>
                  <td className="px-6 py-2">{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>

      </main>
      </DashLayout>
  );
};

export default DashboardPage;
