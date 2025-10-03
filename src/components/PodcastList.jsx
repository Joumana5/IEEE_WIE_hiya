import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";

export default function PodcastList({ podcasts }) {
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [search, setSearch] = useState("");

    const filteredPodcasts = podcasts.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="h-screen flex flex-col items-center justify-center">
            <h2 className="text-3xl text-pink-700 font-semibold mb-5 text-center">
                Liste des Podcasts
            </h2>

                <div className="flex w-full max-w-3xl">
                    <input
                        type="text"
                        placeholder="Rechercher un podcast..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                    <button className="bg-pink-600 p-2 rounded-r-lg hover:bg-pink-700">
                        <MagnifyingGlassIcon className="h-6 w-6 text-white" />
                    </button>
                </div>


            <div className="mt-6 w-full px-4">
                {filteredPodcasts.length === 0 ? (
                    <p className="text-gray-500 text-center">Aucun podcast trouvé...</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {filteredPodcasts.map((p) => (
                            <div
                                key={p.id}
                                className="bg-white p-4 rounded shadow-md cursor-pointer hover:shadow-lg transition"
                            >
                                <h3 className="text-xl font-semibold text-pink-700 text-center mb-2">{p.title}</h3>
                                {p.desc && <p className="text-gray-600 mb-2">{p.desc}</p>}

                                {p.type === "audio" ? (
                                    <audio controls className="w-full">
                                        <source src={p.url} type="audio/mp3" />
                                        Votre navigateur ne supporte pas l’audio.
                                    </audio>
                                ) : (
                                    <video
                                        onClick={() => setSelectedVideo(p.url)}
                                        className="w-full h-40 object-cover rounded"
                                    >
                                        <source src={p.url} type="video/mp4" />
                                        Votre navigateur ne supporte pas la vidéo.
                                    </video>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Dialog
                open={!!selectedVideo}
                onClose={() => setSelectedVideo(null)}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
            >
                <div className="bg-white rounded-lg p-4 w-11/12 md:w-3/4 lg:w-1/2">
                    <video controls autoPlay className="w-full h-auto rounded">
                        <source src={selectedVideo} type="video/mp4" />
                    </video>
                    <div className="flex justify-end">
                        <button
                            onClick={() => setSelectedVideo(null)}
                            className="mt-3 bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800"
                        >
                            Fermer
                        </button>
                    </div>
                </div>
            </Dialog>
        </div>
    );
}
