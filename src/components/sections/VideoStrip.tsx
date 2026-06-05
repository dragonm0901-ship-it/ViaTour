import { asset } from "../../data/travelData";

export default function VideoStrip() {
  return (
    <section id="video" className="cinema">
      <video
        src={asset("1rOteNdExvGNxRVmRvkfchCwa48.mp4")}
        muted
        loop
        autoPlay
        playsInline
        poster={asset("gZoz2mr5VNFO32ftc8uQELC1HHg.png")}
      />
    </section>
  );
}
