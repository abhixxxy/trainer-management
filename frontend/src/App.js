import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch clients from Django API
        axios.get('http://localhost:8000/api/clients/')
            .then(response => {
                setClients(response.data);
                setLoading(false);
            })
            .catch(error => console.error("Error fetching data:", error));
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-10">
            <header className="mb-10">
                <h1 className="text-4xl font-bold text-blue-400">Trainer Dashboard</h1>
                <p className="text-gray-400">Manage your clients and sessions</p>
            </header>

            <main>
                {loading ? (
                    <p>Loading clients...</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {clients.map(client => (
                            <div key={client.id} className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                                <h2 className="text-2xl font-bold mb-2">{client.name}</h2>
                                <p className="text-sm text-gray-300 mb-4">{client.goal}</p>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="bg-blue-600 text-xs px-2 py-1 rounded">Active</span>
                                    <button className="text-blue-400 hover:text-blue-300">View Details &rarr;</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
