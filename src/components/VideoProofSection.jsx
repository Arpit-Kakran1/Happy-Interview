import myVideo from "../assets/happy_video.mp4"
const VideoProofSection = () => {

  return (
    <section id="video-proof" className="section section-centered">
      <h2 className="section-title brown">Video Proof</h2>
      <p className="section-desc gray">
        I'll show you how I got an offer from Amazon using Interview Coder. Throughout this whole video, you'll see me use Interview Coder for both the OA and the final round.
      </p>
      <div className="code-card">
        <div className="code-card__gutter">
          <video src={myVideo} autoPlay loop muted />
          <video />
        </div>

      </div>
    </section>
  );
};

export default VideoProofSection;