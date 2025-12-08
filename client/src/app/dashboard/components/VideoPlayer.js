import { VideoPlayer } from "@/components/ui/video-player";

export default function VideoPlayerLesson({ video_url, video_thumbnail }) {
  return (
    <div
      className="relative w-full bg-muted rounded-lg overflow-hidden"
      style={{ paddingBottom: "56.25%" }}
    >
      <VideoPlayer
        src={video_url}
        poster={video_thumbnail}
        size="full"
        objectFit="cover"
        className="absolute inset-0 w-full h-full max-w-none rounded-lg"
      />
    </div>
  );
}
