import React, { useState } from 'react';
import axios from "axios"

const StatusCard = ({ status = 'pending', label = 'System Server' }) => {
  const statusStyles = {
    connected: {
      bg: 'bg-green-50',
      text: 'text-green-700',
      dot: 'bg-green-500',
      label: 'Connected',
    },
    pending: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      dot: 'bg-amber-500 animate-pulse', 
      label: 'Pending',
    },
    problem: {
      bg: 'bg-red-50',
      text: 'text-red-700',
      dot: 'bg-red-500',
      label: 'Problem',
    },
  };

  const theme = statusStyles[status] || statusStyles.pending;

  return (
    <div className="w-64 p-5 bg-white rounded-xl shadow-md border border-gray-100 transition-all duration-300">
      <div className="flex flex-col gap-1 mb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Server Status
        </span>
        <h3 className="text-lg font-semibold text-gray-800 tracking-tight">
          Network Node 01
        </h3>
      </div>

      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold ${theme.bg} ${theme.text}`}>
        <span className={`h-2 w-2 rounded-full ${theme.dot}`}></span>
        {theme.label}
      </div>
    </div>
  );
};

export default function App() {

  const [currentStatus, setCurrentStatus] = useState('pending'); 
  const [error ,setError] = useState()
//   ['connected', 'pending', 'problem']

    async function fetchApi(){

        try{
                const response = await axios.get("http://localhost:5000/tessdt")
                setCurrentStatus(response.data.status)
    
        }catch(error){
                setError(error.message)
                setCurrentStatus("problem")
        }

    }

  return (
    <div className="flex flex-col items-center justify-center gap-8 p-10 bg-gray-50 min-h-screen font-sans">

     <button onClick={fetchApi} className='p-2 border rounded-md bg-gray-200 hover:bg-white duration-300 hover:shadow-md'>Connect </button>
      <StatusCard status={currentStatus} label="Main Server Cluster" />
      <p className="text-gray-400 text-sm italic">
        {error}
      </p>
    </div>
  );
}