import React from "react";

const Watsappbtn = () => {
  const phoneNumber = "+33784534489"; // Your WhatsApp number in international format
  const defaultMessage = "Hello, I'm interested in booking a call!"; // Your default message

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      defaultMessage
    )}`;
    window.open(url, "_blank");
  };

  return (
    <a
      href="#"
      className="p-4 w-[180px]  whatsappbtn flex justify-center items-center uppercase  rounded-xl shadow-xl font-[700]"
      style={{
        background: "#25D366", // Gradient colors
        letterSpacing: "1.5px",
        color: "white", // Text color
        display: "inline-block", // Ensure button behaves correctly
        textAlign: "center", // Center text
        // boxShadow: "0px 0px 10px 8px #25d36842",
      }}
      onClick={handleWhatsAppClick}
    >
      <i class="text-[26px] relative top-[2px]  mr-[4px] fa-brands fa-whatsapp"></i>
      <span className="relative  text-[14px] md:text-[16px] top-[-2px]">
        Whatsapp
      </span>
    </a>
  );
};

export default Watsappbtn;
