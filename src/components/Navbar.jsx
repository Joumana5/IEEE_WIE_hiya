import { useState } from "react";
import {Drawer, IconButton, List, ListItem, ListItemIcon, ListItemText} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import HistoryIcon from "@mui/icons-material/History";
import PlaylistPlayIcon from "@mui/icons-material/PlaylistPlay";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import DownloadIcon from "@mui/icons-material/Download";

export default function Navbar({ user, onLogout }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    if (!user) return null;

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <>
            <nav className="bg-pink-700 text-white p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <IconButton
                        onClick={toggleSidebar}
                        sx={{ color: "white" }}
                        size="large"
                    >
                        <MenuIcon />
                    </IconButton>

                    <img src="/fff1.png" alt="Logo" width="40" />
                    <h1 className="text-4xl font-bold">Hiya</h1>
                </div>

                <div className="flex items-center gap-4">
          <span>
            Connecté en tant que <strong>{user.role}</strong>
          </span>
                    <button
                        onClick={onLogout}
                        className="bg-white text-pink-800 px-3 py-1 rounded hover:bg-gray-200"
                    >
                        Déconnexion
                    </button>
                </div>
            </nav>

            <Drawer anchor="left" open={sidebarOpen} onClose={toggleSidebar}>
                <div className="w-64 p-4">
                    <h2 className="text-2xl font-semibold text-pink-700 mb-4">
                        Bienvenue {user.role}
                    </h2>
                    <List>
                        <ListItem button>
                            <ListItemIcon>
                                <HomeIcon />
                            </ListItemIcon>
                            <ListItemText primary="Accueil" />
                        </ListItem>

                        <ListItem button>
                            <ListItemIcon>
                                <HistoryIcon />
                            </ListItemIcon>
                            <ListItemText primary="Historique" />
                        </ListItem>

                        <ListItem button>
                            <ListItemIcon>
                                <PlaylistPlayIcon />
                            </ListItemIcon>
                            <ListItemText primary="Playlists" />
                        </ListItem>

                        <ListItem button>
                            <ListItemIcon>
                                <ThumbUpIcon />
                            </ListItemIcon>
                            <ListItemText primary="Vidéo j'aime" />
                        </ListItem>

                        <ListItem button>
                            <ListItemIcon>
                                <DownloadIcon />
                            </ListItemIcon>
                            <ListItemText primary="Téléchargements" />
                        </ListItem>
                    </List>
                </div>
            </Drawer>
        </>
    );
}
