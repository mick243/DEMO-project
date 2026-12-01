import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
// import Process from "./components/Process";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div className="container">
          <Hero />
        </div>
        <Skills />
        <Projects />
        {/* <Process /> */}
        <Education />
        {/* 이력서 · GitHub · 연락처는 다 본 뒤에 오도록 맨 아래에 둡니다(12-01). */}
        <About />
      </main>
      <Footer />
    </>
  );
}
