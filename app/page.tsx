import Cursor from "@/components/landing/Cursor";
import Dawn from "@/components/landing/Dawn";
import Hero from "@/components/landing/Hero";
import Hood from "@/components/landing/Hood";
import Marquee from "@/components/landing/Marquee";
import Nav from "@/components/landing/Nav";
import Roles from "@/components/landing/Roles";
import Smooth from "@/components/landing/Smooth";
import Statement from "@/components/landing/Statement";
import Story from "@/components/landing/Story";

export default function Landing() {
  return (
    <>
      <Smooth />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Story />
        <Marquee />
        <Hood />
        <Roles />
        <Dawn />
      </main>
    </>
  );
}
