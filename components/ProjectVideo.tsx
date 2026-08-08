export default function ProjectVideo({ videoUrl }: { videoUrl: string }) {
  // Extract video ID from youtube URL to create embed URL
  let embedUrl = videoUrl;
  
  try {
    if (videoUrl.includes('youtube.com/watch?v=')) {
      const url = new URL(videoUrl);
      const videoId = url.searchParams.get('v');
      if (videoId) {
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
      }
    } else if (videoUrl.includes('youtu.be/')) {
      const videoId = videoUrl.split('youtu.be/')[1].split('?')[0];
      if (videoId) {
        embedUrl = `https://www.youtube.com/embed/${videoId}`;
      }
    }
  } catch (e) {
    // If URL parsing fails, just use the original URL (maybe it's already an embed link)
    console.error("Failed to parse video URL", e);
  }

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg border border-border bg-black">
      <iframe
        src={embedUrl}
        title="Project Video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute top-0 left-0 w-full h-full border-0"
      ></iframe>
    </div>
  );
}
