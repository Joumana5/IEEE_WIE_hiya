import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import AdminPage from "./components/AdminPage";
import ClientPage from "./components/ClientPage";

function App() {
    const [user, setUser] = useState(null);
    const [podcasts, setPodcasts] = useState([]);

    useEffect(() => {
        const storedUser = localStorage.getItem("agri_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        const storedPodcasts = localStorage.getItem("agri_podcasts");
        if (storedPodcasts) {
            setPodcasts(JSON.parse(storedPodcasts));
        }
    }, []);

    const addPodcast = (podcast) => {
        const updated = [podcast, ...podcasts];
        setPodcasts(updated);
        localStorage.setItem("agri_podcasts", JSON.stringify(updated));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("agri_user");
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar user={user} onLogout={logout} />
            <div className="container mx-auto p-4">
                {!user ? (
                    <Login setUser={setUser} />
                ) : user.role === "admin" ? (
                    <AdminPage podcasts={podcasts} addPodcast={addPodcast} />
                ) : (
                    <ClientPage podcasts={podcasts} />
                )}
            </div>
        </div>
    );
}

export default App;
