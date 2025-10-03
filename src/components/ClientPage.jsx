import PodcastList from "./PodcastList";

export default function ClientPage({ podcasts }) {
    return (
        <div>
            <PodcastList podcasts={podcasts} />
        </div>
    );
}
