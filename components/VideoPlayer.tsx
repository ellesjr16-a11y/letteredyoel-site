// The browser's own video player: no ads, no tracking, no suggested videos.
const typeOf = (src: string) =>
  src.endsWith('.webm') ? 'video/webm' : src.endsWith('.mov') ? 'video/quicktime' : 'video/mp4';

export default function VideoPlayer({ src, poster, captions, title }: { src: string; poster?: string; captions?: string; title: string }) {
  return (
    <div className="video">
      <video controls playsInline preload="metadata" poster={poster} aria-label={title}>
        <source src={src} type={typeOf(src)} />
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
        <a href={src}>Download the video</a>
      </video>
    </div>
  );
}
