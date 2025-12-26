import React, { useState } from "react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [visibleCount, setVisibleCount] = useState(5); // Initially show 5 FAQs

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleLoadMore = () => {
    setVisibleCount(visibleCount + 5); // Show 5 more FAQs when "Load More" is clicked
  };

 const faqs = [
  {
    question: "How does the booking process work?",
    answer:
      "A quick WhatsApp message is all it takes. We confirm your date, adapt to your plans, and take care of everything from there.",
  },
  {
    question: "How much time do you need to film and take photos?",
    answer:
      "We offer half-day and full-day options. You choose how much of your holiday you’d like us to capture, from skiing to après-ski.",
  },
  {
    question: "Do you provide drone footage?",
    answer:
      "Yes. Every package includes cinematic aerial shots to give your experience breathtaking perspectives.",
  },
  {
    question: "Can we suggest ideas for shots and locations?",
    answer:
      "Of course. Some clients prefer to let us lead, others share a vision. Either way, we adapt and capture your day with style.",
  },
  {
    question: "How long does it take to get the final video and photos?",
    answer:
      "Your edited photos and film are usually ready within 3 days. Express delivery is available during peak season if needed.",
  },
  {
    question: "Do you shoot in multiple locations?",
    answer:
      "Yes. We can capture moments across the 3 Vallées area, both on and off the slopes. We just ask that your group has its own ski instructor for safety.",
  },
  {
    question: "What equipment do you use?",
    answer:
      "We use professional cameras, drones, and stabilization gear to ensure cinematic quality in any weather or terrain.",
  },
  {
    question: "What if the weather is bad on the filming day?",
    answer:
      "Even cloudy days can produce incredible images. If conditions are extreme, we’ll do our best to arrange another day, subject to availability.",
  },
  {
    question: "How discreet is your team during the shoot?",
    answer:
      "We blend into your day and work unobtrusively, ensuring your holiday flows naturally while we capture the best moments.",
  },
  {
    question: "Can we customize the video and photo package?",
    answer:
      "Yes. Whether it’s specific music, themes, or a certain style, we tailor the edit to match your vision so the result feels uniquely yours.",
  },
  {
    question: "What is the cost of your service?",
    answer:
      "We offer half-day and full-day packages. For bespoke requests, we can create a tailored offer that matches your specific needs.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "If you cancel within 7 days of the shoot, we don’t offer refunds. However, we can keep the amount as credit for another date, another person, or the next season, depending on availability.",
  },
  {
    question: "Can you capture our après-ski experience?",
    answer:
      "Absolutely. We specialize in capturing the energy and atmosphere of après-ski moments through film and photography, so you can relive them long after the holiday is over.",
  },
  {
    question: "Do you work with families and children?",
    answer:
      "Yes. Many of our clients are families, and we know how to capture natural, joyful moments while keeping the experience easy and stress-free.",
  },
  {
    question: "Are the photos and videos private?",
    answer:
      "Yes. Discretion is a core part of our service. Content is never shared without your approval.",
  },
];


  return (
    <section id="faqs" className="section">
      <div className="padding-section-large padding-section_home-faq">
        <div className="container-medium">
          <div>
            <div className="section-heading">
              <div className="text-color-white">
                <h2 className="heading-style-h2 text-white">
                  Have a <span className="text-color-gradient">Question?</span>
                </h2>
              </div>
            </div>
            <div className="padding-top padding-xlarge">
              <div className="home-faq-wrap">
                {faqs.slice(0, visibleCount).map((faq, index) => (
                  <div key={index} className="card card-faq">
                    <div
                      className="card-faq_heading"
                      onClick={() => handleToggle(index)}
                    >
                      <div className="text-color-white">
                        <div className="text-weight-medium">
                          <div className="text-size-xlarge mobile-text-size-large">
                            {faq.question}
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          transform:
                            openIndex === index
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                          transition: "transform 0.3s ease",
                        }}
                        className="card-faq_toggle-button"
                      >
                        <div className="svg-icon full w-embed">
                          <svg
                            width="100%"
                            height="100%"
                            viewBox="0 0 32 32"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M26.7075 12.7074L16.7075 22.7074C16.6146 22.8004 16.5043 22.8742 16.3829 22.9245C16.2615 22.9748 16.1314 23.0007 16 23.0007C15.8686 23.0007 15.7385 22.9748 15.6171 22.9245C15.4957 22.8742 15.3854 22.8004 15.2925 22.7074L5.29251 12.7074C5.10487 12.5198 4.99945 12.2653 4.99945 11.9999C4.99945 11.7346 5.10487 11.4801 5.29251 11.2924C5.48015 11.1048 5.73464 10.9994 6.00001 10.9994C6.26537 10.9994 6.51987 11.1048 6.70751 11.2924L16 20.5862L25.2925 11.2924C25.3854 11.1995 25.4957 11.1258 25.6171 11.0756C25.7385 11.0253 25.8686 10.9994 26 10.9994C26.1314 10.9994 26.2615 11.0253 26.3829 11.0756C26.5043 11.1258 26.6146 11.1995 26.7075 11.2924C26.8004 11.3854 26.8741 11.4957 26.9244 11.617C26.9747 11.7384 27.0006 11.8686 27.0006 11.9999C27.0006 12.1313 26.9747 12.2614 26.9244 12.3828C26.8741 12.5042 26.8004 12.6145 26.7075 12.7074Z"
                              fill="#E2E0E0"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        height: openIndex === index ? "auto" : "0px",
                        overflow: "hidden",
                        transition: "height 0.3s ease",
                      }}
                      className="card-faq_body"
                    >
                      <div className="card-faq_inner-body">
                        <div className="text-weight-medium">
                          <div className="text-size-medium">{faq.answer}</div>
                        </div>
                      </div>
                    </div>
                    <div className="card_noise"></div>
                  </div>
                ))}
              </div>

              <div className=" flex justify-center mt-5 ">
                {/* Load More Button */}
                {visibleCount < faqs.length && (
                  <div className="text-center border-2 p-4  rounded-xl w-[200px] border-[#4B5563]">
                    <button
                      className="load-more-button text-white uppercase"
                      onClick={handleLoadMore}
                    >
                      Load More
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
