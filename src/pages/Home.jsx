import React, { useEffect } from "react";
import "../styles/global-styles.css";
import "../styles/styles_home-hiw.css";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrustedStartups from "../components/TrustedStartups";
import TheSolution from "../components/TheSolution";
import Portfolio from "../components/Portfolio";
import WhyVideospark from "../components/WhyVideospark";
import Testimonials from "../components/Testimonials";
import Process from "../components/Process";
import GetStarted from "../components/GetStarted";
import Reviews from "../components/Reviews";
import Pricing from "../components/Pricing";
import SuccessStories from "../components/SuccessStories";
import FAQ from "../components/FAQ";
import ReadySection from "../components/ReadySection";
import Footer from "../components/Footer";
import VideoPopup from "../components/VideoPopup";
import Portfolioright from "../components/Portfolioright";
import Sliderasim from "../components/Sliderasim";
import Marqueeslider from "../components/marqueeslider";
import { Link } from "react-router-dom";

const Home = () => {
  useEffect(() => {
    // Ensure Webflow is defined globally
    window.Webflow = window.Webflow || [];

    // Define the function to be pushed
    const resetVideoTimeOnFirstPlay = () => {
      document.querySelectorAll("video").forEach((video) => {
        let playCount = 0;

        video.addEventListener("play", function () {
          if (playCount === 0) {
            this.currentTime = 0;
          }
          playCount += 1;
        });
      });
    };

    // Push the function to Webflow
    window.Webflow.push(resetVideoTimeOnFirstPlay);

    // Call the function directly to ensure it runs
    resetVideoTimeOnFirstPlay();
  }, []);

  return (
    <>
      <div className="page-wrapper">
        <main className="main-wrapper">
          <Navbar />
          {/* <Portfolioright /> */}

          <Hero />
          <TrustedStartups />
          <TheSolution />
          {/* <Sliderasim /> */}
          <Marqueeslider />
          {/* <Portfolio /> */}
          <WhyVideospark />
          <Testimonials />
          <Process />
          <GetStarted />
          <Reviews />
          <Pricing />
          {/* <SuccessStories /> */}
          <FAQ />
          <ReadySection />
          <Footer />
        </main>

        <VideoPopup />
      </div>
    </>
  );
};

export default Home;
