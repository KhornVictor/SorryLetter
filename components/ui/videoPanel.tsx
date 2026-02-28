import {YoutubePlayerWithOverlay} from "./youtubePlayer ";


export default function VideoPanel() {
  return (
    <div className="w-full h-full overflow-hidden">
      <YoutubePlayerWithOverlay videoId="Pl3j8gRkg1I" />
    </div>
  );
}
