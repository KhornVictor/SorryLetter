import YouTube from "react-youtube";

const YoutubePlayer = ({ videoId }: { videoId: string }) => {
  const opts = {
    height: "100%",
    width: "100%",
    playerVars: {
      autoplay: 1,
      controls: 0,
      modestbranding: 1,
      rel: 0,
      showinfo: 0,
      mute: 1,
      loop: 1,
      playlist: videoId, 
    },
  };

  return (
    <div className="fixed inset-0 h-dvh w-screen overflow-hidden">
      <YouTube
        videoId={videoId}
        opts={opts}
        className="absolute top-1/2 left-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 [&>div]:h-full [&>div]:w-full"
        iframeClassName="h-full w-full"
      />
    </div>
  );
};

const YoutubePlayerWithOverlay = ({ videoId }: { videoId: string }) => {
  const opts = {
    height: "100%",
    width: "100%",
    playerVars: {
      autoplay: 1,
      controls: 0,
      modestbranding: 1,
      rel: 0,
      showinfo: 0,
      mute: 1,
      loop: 1,
      playlist: videoId, 
    },
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="absolute top-1/2 scale-200 left-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 [&>div]:h-full [&>div]:w-full">
        <YouTube
          videoId={videoId}
          opts={opts}
          className="w-full h-full"
          iframeClassName="w-full h-full pointer-events-none"
        />
      </div>
    </div>
  );
};

export { YoutubePlayer, YoutubePlayerWithOverlay };
