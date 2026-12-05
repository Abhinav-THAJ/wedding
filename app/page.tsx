import Ornaments from "@/components/Ornaments";
import Hero from "@/components/Hero";
import { Engagement, Footer, SaveTheDate, Wedding } from "@/components/Sections";
import Rsvp from "@/components/Rsvp";
import MusicButton from "@/components/MusicButton";
import AutoScroll from "@/components/AutoScroll";
import Intro from "@/components/Intro";

export default function Page() {
  return (
    <>
      <Ornaments />
      <Intro />
      <main className="card">
        <Hero />
        <SaveTheDate />
        <Engagement />
        <Wedding />
        <Rsvp />
        <Footer />
      </main>
      <MusicButton />
      <AutoScroll />
    </>
  );
}
