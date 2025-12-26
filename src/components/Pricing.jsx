import React from "react";
import "../styles/styles_home-pricing.css";
import { useState } from "react";
const Pricing = () => {
  // State to track the active tab
  const [activeTab, setActiveTab] = useState("Tab 1");

  // Handle tab click
  const handleTabClick = (tab) => {
    setActiveTab(tab); // Update the active tab state
  };

  const data = {
    "Tab 1": [
      {
        title: "Half-Day Package",
        price: "750 €",
        description:
          "A focused 4-hour shoot capturing the essence of your ski experience. Includes drone, photography, video, and edit.",
        features: [
          "35+ Pictures",
          "Skiing Video Clips",
          "1 min Memories Video Recap",
          "Drone Shots",
        ],
        button: "BOOK NOW",
      },
      {
        title: "Full Day Package",
        // discount: "1500 €",
        price: " 1200 €",
        description:
          "From the slopes to après-ski, a complete cinematic story of your day. Includes drone, photography, video, and full edit delivered within days.",
        features: [
          "50+ Pictures",
          "Skiing Video Clips",
          "2 min Memories Video Recap",
          "Breathtaking Drone Shots",
          "Apres-ski Moments",
          "Exclusive Souvenirs",
        ],
        button: "BOOK NOW",
      },
      {
        title: "Full Day Cinema Experience ",
        price: "4500 €",
        description:
          "An exclusive cinematic production of your Courchevel holiday. Designed for those who want their time on the slopes remembered with the same artistry as a Hollywood film.",
        features: [
          "Magazine-quality photography",
          "Hollywood-grade cinematic cameras",
          "Bespoke recap film of your day",
          "Aerial and drone perspectives",
          "Après-ski highlights",
          "Exclusive keepsakes",
        ],
        button: "BOOK NOW",
      },
    ],
    "Tab 2": [
      {
        title: "Private Events",
        price: "950 €",
        description:
          "IDiscreet coverage of your evening or private celebration. Tailored to your schedule and style, with photography and film designed to capture the atmosphere without intrusion.",
        features: [
          "Elegant photography and video highlights",
          "Coverage adapted to your event’s flow",
          "Optional extended hours for longer evenings",
        ],
        button: "BOOK NOW",
      },
      {
        title: "DJ Party",
        price: "1350 €",
        description:
          "High-energy filming and photography of your DJ event, transformed into cinematic recaps and powerful visuals ready to share.",
        features: [
          "Dynamic event photography",
          "Cinematic video recap",
          "Aerial and drone perspectives for unique angles",
        ],
        button: "BOOK NOW",
      },
      // {
      //   title: "Custom Package",
      //   price: "From 500 €",
      //   description:
      //     "Perfect for businesses with specific needs or creative ideas that require a custom approach to their content.",
      //   features: [
      //     "Tailored Photo and Video Coverage",
      //     "Flexible Drone and Highlight Options",
      //     "Customized to Match Your Brand’s Vision",
      //   ],
      //   button: "Get in Touch",
      // },
    ],
    "Tab 3": [
      {
        title: "Custom Request",
        price: "From 350 €",
        description:
          "Perfect for businesses with specific needs or creative ideas that require a custom approach to their content.",
        features: [
          "Tailored Photo and Video Coverage",
          "Flexible Drone and Highlight Options",
          "Customized to Match Your Brand’s Vision",
          "360 Listing Tours",
        ],
        button: "Get in Touch",
      },
    ],
  };

  const sendMessageToWhatsApp = (packageDetails) => {
    const phoneNumber = "+33784534489";
    const message = encodeURIComponent(
      `Hi, I'm interested in the following package:\n\n` +
      `*Title:* ${packageDetails.title}\n` +
      `*Price:* ${packageDetails.price}\n` +
      `*Description:* ${packageDetails.description}\n` +
      `*Features:* ${packageDetails.features.join(", ")}`
    );
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <>
      <section id="pricing" className="section">
        <div className="padding-section-large padding-section_home-pricing">
          <div className="px-[20px]">
            <div>
              <div className="section-heading">
                <div className="text-color-white">
                  <h2 className="heading-style-h2 text-white">
                    Our
                    <span className="text-color-gradient"> packages</span>
                  </h2>
                </div>
              </div>
              <div className="video-tabs_menu hidden-scrollbar w-tab-menu">
                <a
                  data-w-tab="Tab 1"
                  onClick={() => handleTabClick("Tab 1")}
                  className={`video-tabs_tab-link w-inline-block w-tab-link ${activeTab === "Tab 1" ? "w--current" : ""
                    }`}
                >
                  <div className="svg-icon _1x1 w-embed">
                    <i class="fa-solid fa-person-skiing" style={{ color: "white" }}></i>
                  </div>
                  <div style={{ color: "white" }}>Ski</div>
                </a>
                <a
                  onClick={() => handleTabClick("Tab 2")}
                  data-w-tab="Tab 2"
                  className={`video-tabs_tab-link w-inline-block w-tab-link ${activeTab === "Tab 2" ? "w--current" : ""
                    }`}
                >
                  <div className="svg-icon _1x1 w-embed">
                    <i class="fa-solid fa-champagne-glasses" style={{ color: "white" }}></i>
                  </div>
                  <div style={{ color: "white" }}>Events</div>
                </a>
                {/* <a
                  onClick={() => handleTabClick("Tab 3")}
                  data-w-tab="Tab 3"
                  className={`video-tabs_tab-link w-inline-block w-tab-link ${
                    activeTab === "Tab 3" ? "w--current" : ""
                  }`}
                >
                  <div className="svg-icon _1x1 w-embed">
                    <i class="fa-solid fa-house" style={{color:"white"}}></i>
                  </div>
                  <div>
                    <strong style={{color:"white"}}>Real Estate</strong>
                  </div>
                </a> */}
              </div>
              <div className="padding-top mt-[40px]">
                {/* <div className="home-pricing-grid place-content-center"> */}
<div
  className="grid gap-[30px] mx-auto max-w-[1600px]
  [grid-template-columns:repeat(auto-fit,minmax(300px,max-content))] justify-center"
>

                  {data[activeTab].map((option, index) => (
                    <div className="card card-pricing max-w-[500px]">
                      <div className="card-pricing_heading">
                        <div className="text-weight-medium">
                          <div>{option.title}</div>
                        </div>
                        <div className="text-style-allcaps flex items-center">
                          <div className="text-[16px] mr-2 !normal-case">From</div>

                          <h4 className="heading-style-h4">
                            {" "}
                            <del>{option.discount && option.discount}</del>{" "}
                            {option.price}
                          </h4>
                        </div>
                        <div className="text-weight-medium">
                          <div className="text-size-medium">
                            {option.description}
                          </div>
                        </div>
                      </div>
                      <div className="card-pricing_content">
                        {option.features.map((feature, idx) => (
                          <div className="card-pricing_list" key={idx}>
                            <div className="card-pricing_list-icon">
                              <div className="svg-icon full w-embed rounded-full bg-[#0074ec]">
                                <i className="fa-solid fa-check text-white text-[15px]"></i>
                              </div>
                            </div>
                            <div className="card-why_list-text">
                              <div className="text-weight-medium">
                                {feature}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="card-pricing_cta">
                        <div className="card-pricing_cta flex justify-center">
                          {/* Show Instagram button for specific options */}
                          {(activeTab === "Tab 1" &&
                            option.title === "Full Day ") ||
                            (activeTab === "Tab 2" &&
                              (option.title === "Full Event " ||
                                option.title === "Custom Package")) ? (
                            <button
                              humblytics="pricing-25s_button"
                              onClick={() => sendMessageToWhatsApp(option)}
                              className="buttoninsta w-button"
                            >
                              {option.button}
                            </button>
                          ) : (
                            /* Default 'GET STARTED' button for all other options */
                            <button
                              humblytics="pricing-25s_button"
                              onClick={() => sendMessageToWhatsApp(option)}
                              className="buttoninsta w-button"
                            >
                              {option.button}
                            </button>
                          )}
                        </div>
                      </div>
                      {/* Show "Most Popular" badge for specific packages */}
                      {(activeTab === "Tab 1" &&
                        option.title === "Full Day Package") ||
                        (activeTab === "Tab 2" &&
                          option.title === "Full Event ") ? (
                        <div>
                          <div className="card-pricing_bg"></div>
                          <div className="card-pricing_label">
                            <div className="text-color-white">
                              <div className="text-weight-bold">
                                <div className="text-style-allcaps">
                                  <div className="text-size-tiny">
                                    Most Popular
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : null}
                      {/* {activeTab === "Tab 1" &&
                        option.title === "Full Day Cinema Experience " ? (
                        <div>
                          <div className="card-pricing_label">
                            <div className="text-color-white">
                              <div className="text-weight-bold">
                                <div className="text-style-allcaps">
                                  <div className="text-size-tiny">
                                    5500 € value
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : null} */}
                      <div className="card_noise"></div>
                    </div>
                  ))}

                </div>
                <div className="text-center text-[13px] md:text-[14px] w-full mt-8">Availability is very limited. Reserve early to secure your date.</div>
              </div>
            </div>
          </div>
        </div>

        <div className="home-pricing_ornament">
          {/* <img
            src="https://cdn.prod.website-files.com/659602a8a781e80b03a8096b/6597a5f7b438dfcdd0e1c7f2_home-hero_ornament-2.webp"
            loading="lazy"
            sizes="100vw"
            srcSet="
                https://assets-global.website-files.com/659602a8a781e80b03a8096b/6597a5f7b438dfcdd0e1c7f2_home-hero_ornament-2-p-500.png   500w,
                https://assets-global.website-files.com/659602a8a781e80b03a8096b/6597a5f7b438dfcdd0e1c7f2_home-hero_ornament-2-p-800.png   800w,
                https://assets-global.website-files.com/659602a8a781e80b03a8096b/6597a5f7b438dfcdd0e1c7f2_home-hero_ornament-2-p-1080.png 1080w,
                https://assets-global.website-files.com/659602a8a781e80b03a8096b/6597a5f7b438dfcdd0e1c7f2_home-hero_ornament-2-p-1600.png 1600w,
                https://assets-global.website-files.com/659602a8a781e80b03a8096b/6597a5f7b438dfcdd0e1c7f2_home-hero_ornament-2-p-2000.png 2000w,
                https://assets-global.website-files.com/659602a8a781e80b03a8096b/6597a5f7b438dfcdd0e1c7f2_home-hero_ornament-2-p-2600.png 2600w,
                https://assets-global.website-files.com/659602a8a781e80b03a8096b/6597a5f7b438dfcdd0e1c7f2_home-hero_ornament-2.webp       2790w
              "
            alt=""
            className="image-full h-auto"
          /> */}
        </div>


        {/* <div className="section_bg"></div> */}
      </section>
    </>
  );
};

export default Pricing;
