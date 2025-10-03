import React, { useState } from "react";

export default function PodcastForm({ addPodcast }) {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [file, setFile] = useState(null);
    const [type, setType] = useState("audio");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !file) return;

        const newPodcast = {
            id: Date.now(),
            title,
            desc,
            type,
            url: URL.createObjectURL(file),
        };

        addPodcast(newPodcast);
        setTitle("");
        setDesc("");
        setFile(null);
        setType("audio");
    };
    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     if (!title || !file) return;
    //
    //     const reader = new FileReader();
    //     reader.onloadend = () => {
    //         const newPodcast = {
    //             id: Date.now(),
    //             title,
    //             desc,
    //             type,
    //             url: reader.result, // <-- base64
    //         };
    //
    //         addPodcast(newPodcast);
    //         setTitle("");
    //         setDesc("");
    //         setFile(null);
    //         setType("audio");
    //     };
    //
    //     reader.readAsDataURL(file); // convertit en base64
    // };


    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-4 rounded shadow-md mb-6"
        >
            <h2 className="text-lg font-semibold mb-2">Ajouter un Podcast</h2>
            <input
                type="text"
                placeholder="Titre"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border p-2 mb-2 rounded"
            />
            <textarea
                placeholder="Description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full border p-2 mb-2 rounded"
            ></textarea>
            <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full border p-2 mb-2 rounded"
            >
                <option value="audio">Audio</option>
                <option value="video">Vidéo</option>
            </select>
            <input
                type="file"
                accept={type === "audio" ? "audio/*" : "video/*"}
                onChange={(e) => setFile(e.target.files[0])}
                className="mb-2"
            />
            <div className="flex justify-end">

            <button
                type="submit"
                className="bg-pink-700 text-white px-4 py-2 rounded hover:bg-pink-800"
            >
                Poster
            </button>
            </div>
        </form>
    );
}
