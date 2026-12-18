import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import Steps from "@/components/landing/Steps";
import RoleCards from "@/components/landing/RoleCards";
import Hood from "@/components/landing/Hood";
import Cta from "@/components/landing/Cta";
import Footer from "@/components/landing/Footer";

export default function Landing() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Steps />
        <RoleCards />
        <Hood />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
