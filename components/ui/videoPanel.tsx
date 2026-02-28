type VideoPanelProps = {
  title?: string;
  videoSrc?: string;
};

export default function VideoPanel({
  title = "Our Memory Video",
  videoSrc = "/VID20231029173544.mp4",
}: VideoPanelProps) {
  return (
    <div className="w-full h-full overflow-hidden">
      <video
        src={videoSrc}
        className="aspect-video w-full h-full object-cover"
        autoPlay
        muted
        loop
        preload="metadata"
      />
    </div>
  );
}
