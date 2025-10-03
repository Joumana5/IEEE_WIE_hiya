import PodcastForm from "./PodcastForm";
import PodcastList from "./PodcastList";

export default function AdminPage({ podcasts, addPodcast }) {
    return (
        <div>
            <PodcastForm addPodcast={addPodcast} />
            <PodcastList podcasts={podcasts} />
        </div>
    );
}
