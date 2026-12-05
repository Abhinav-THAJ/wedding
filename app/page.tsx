import Ornaments from "@/components/Ornaments";
import Hero from "@/components/Hero";
import { Engagement, Footer, SaveTheDate } from "@/components/Sections";
import Rsvp from "@/components/Rsvp";
import MusicButton from "@/components/MusicButton";
import AutoScroll from "@/components/AutoScroll";
import Intro from "@/components/Intro";
import ChatButton from "@/components/ChatButton";

export default function Page() {
  return (
    <>
      <Ornaments />
      <Intro />
      <main className="card">
        <Hero />
        <SaveTheDate />
        <Engagement />
        <Rsvp />
        <Footer />
      </main>
      <ChatButton />
      <MusicButton />
      <AutoScroll />
    </>
  );
}
