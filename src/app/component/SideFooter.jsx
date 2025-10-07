import Link from "next/link";
import { use } from "react";

const SideFooter = () => {
  return (
    <section>
      <div className="skew skew-top mr-for-radius">
        <svg
          className="h-8 md:h-12 lg:h-20 w-full text-gray-900"
          viewBox="0 0 10 10"
          preserveAspectRatio="none"
        >
          <polygon fill="currentColor" points="0 0 10 10 0 10" />
        </svg>
      </div>
      <div className="skew slew-top ml-for-radius">
        <svg
          className="h-8 md:h-12 lg:h-20 w-full text-gray-900"
          viewBox="0 0 10 10"
          preserveAspectRatio="none"
        >
          <polygon fill="currentColor" points="0 10 10 0 10 10" />
        </svg>
      </div>
      <div className="py-20 bg-gray-900 radius-for-skewed">
        <div className="container mx-auto px-4">
          <div className="pb-12 flex flex-wrap items-center justify-between border-b border-gray-800">
            <a href="/">
              <img
                className="h-12"
                width="auto"
                src="/asset/logo/mono-white.svg"
                alt=""
              />
            </a>
          </div>
          <div className="w-full lg:w-auto">
            <ul className="flex flex-wrap lg:space-x-5 items-center pt-6">
              <li className="w-full md:w-auto mb-2 md:mb-0">
                <Link
                  className="text-gray-400 lg:text-sm hover:text-gray-300"
                  rel="stylesheet"
                  href={"/"}
                >
                  Start
                </Link>
              </li>
              <li className="hidden md:block">
                <svg
                  className="mx-4 w-4 h-4 text-gray-700"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                  />
                </svg>
              </li>
              <li className="w-full md:w-auto mb-2 md:mb-0">
                <Link
                  className="lg:text-sm text-gray-400 hover:text-gray-300"
                  href={"/services"}
                >
                  Services
                </Link>
              </li>
              <li className="hidden md:block">
                <svg
                  className="mx-4 w-4 h-4 text-gray-700"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                  />
                </svg>
              </li>
              <li className="w-full md:w-auto mb-2 md:mb-0">
                <Link
                  className="text-gray-400 lg:text-sm hover:text-gray-300"
                  href={"/projects"}
                >
                  Projects
                </Link>
              </li>
              <li className="hidden md:block">
                <svg
                  className="mx-4 w-4 h-4 text-gray-700"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                  />
                </svg>
              </li>
              <li>
                <Link
                  href={"/testimonials"}
                  className="text-gray-400 hover:text-gray-300 lg:text-sm"
                >
                  Testimonials
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-between items-center px-5">
          <p className="order-last text-sm text-gray-400">
            © {new Date().getFullYear()} All rights reserved.
          </p>
          <div className=" lg:mb-0 order-first lg:order-last ">
            <a
              className="inline-block mr-2 p-2 bg-gray-800 rounded hover:bg-gray-700"
              target="_blank"
              href="https://www.facebook.com/profile.php?id=61573133143759"
            >
              <img target="_blank" src="/asset/social/facebook.svg" alt="" />
            </a>
            <a
              className="inline-block mr-2 p-2 bg-gray-800 rounded hover:bg-gray-700"
              target="_blank"
              href="https://www.instagram.com/jinna_89?igsh=M2MxN3R6YjhnaXB0"
            >
              <img src="/asset/social/instagram.svg" alt="" />
            </a>
            <a
              className="inline-block mr-2 p-2 bg-gray-800 rounded hover:bg-gray-700"
              href="/"
            >
              <img src="/asset/social/twiter.svg" alt="" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SideFooter;
