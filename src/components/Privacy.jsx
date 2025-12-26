import React from "react";
import "./Servicespage.css";
import { Link } from "react-router-dom";
const Privacy = () => {
  return (
    <div>
      <Link
        to="/"
        className="bg-white flex justify-center items-center rounded-full left-[20px] top-[20px] cursor-pointer w-[50px] h-[50px] absolute"
      >
        <i class="fa-solid fa-arrow-left text-black text-[22px] font-[800]"></i>
      </Link>

      <div className="sectionservice">
        <div className="max-w-[1200px] m-auto px-[20px]">
          <h1 className="text-center font-[800] text-[55px]">Privacy Policy</h1>
          {/* <p className="text-center mt-[6px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque nisi
            fuga ex ipsum qui magnam esse quia illum aspernatur, repellat, animi
            voluptatibus laborum voluptatem. Quam eligendi saepe voluptatem
            totam suscipit! Lorem ipsum dolor, sit amet consectetur adipisicing
            elit. Provident impedit quas tempore neque quisquam magnam odit
            eligendi recusandae laboriosam dolorum eaque sapiente accusamus fuga
            consectetur sed, similique voluptatem quia. Repellendus.
          </p> */}
        </div>
      </div>
      <section className="Termscontent my-[50px]">
        <div className="max-w-[1600px] m-auto px-[20px]">
          <h1 className="mainheadingterms">Privacy Policy</h1>
          <ul className="privacylist pb-[50px]">
            <li>
              <b className="text-[22px]">1. Personal Information Collected</b>{" "}
              <br /> We collect your name, email, phone number, and any
              additional details necessary to fulfill your booking, including
              special requests
            </li>
            <li>
              <b className="text-[22px]"> 2. Data Usage</b> <br /> We collect
              your name, email, phone number, and any additional details
              necessary to fulfill your booking, including special requests
            </li>
            <li>
              <b className="text-[22px]"> 3. Data Sharing</b> <br /> We may
              share your data with trusted third-party providers, such as CRM
              tools and secure payment processors, to facilitate services.
            </li>
            <li>
              <b className="text-[22px]">4. Data Security</b> <br /> We ensure
              your data is secure by limiting access to our systems and using
              PCI-compliant payment processors. No unauthorized person has
              access to your personal information.
            </li>
            <li>
              <b className="text-[22px]">5. Client Rights</b> <br /> Clients may
              request access to or deletion of their personal data by contacting
              us via email.
            </li>
            <li>
              <b className="text-[22px]">6. Policy Updates</b> <br /> Any
              updates to this privacy policy will be communicated via email.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
  s;
};

export default Privacy;
