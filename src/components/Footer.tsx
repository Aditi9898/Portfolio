import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#071329] text-white mt-32">
      <div className="max-w-7xl mx-auto px-8 py-24">

        <div className="grid md:grid-cols-3 gap-20">

          {/* LEFT */}
          <div className="" style={{marginLeft: "10%"}}>

            <h2 className="text-3xl font-bold mb-8">
              Aditi Choudhary
            </h2>

            <p className="text-slate-300 text-xl leading-10 max-w-xl">
              Frontend Software Engineer with 3.5+ years of experience
              building scalable React applications and enterprise web
              solutions. MSc Advanced Computer Science graduate from
              the University of Sussex and currently open to new
              opportunities.
            </p>

            {/* Social Icons */}
            <div className="flex gap-6 mt-10">

              <a
                href="https://github.com/Aditi9898"
                target="_blank"
                rel="noreferrer"
                className="
                  w-16
                  h-16
                  rounded-full
                  bg-slate-800
                  flex
                  items-center
                  justify-center
                  text-2xl
                  hover:bg-indigo-600
                  transition
                "
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/aditi-choudhary-699513190/"
                target="_blank"
                rel="noreferrer"
                className="
                  w-16
                  h-16
                  rounded-full
                  bg-blue-600
                  flex
                  items-center
                  justify-center
                  text-2xl
                "
              >
                <FaLinkedinIn />
              </a>

              <a
                href="mailto:choudharyaditi409@gmail.com"
                className="
                  w-16
                  h-16
                  rounded-full
                  bg-slate-800
                  flex
                  items-center
                  justify-center
                  text-2xl
                  hover:bg-indigo-600
                  transition
                "
              >
                <FaEnvelope />
              </a>

            </div>

          </div>

          {/* QUICK LINKS */}
          <div className="" style={{marginLeft: "20%"}}>

            <h3 className="text-3xl font-semibold mb-8">
              Quick Links
            </h3>

            <div className="flex flex-col gap-5 text-xl">

              <a href="#about" className="hover:text-indigo-400">
                About
              </a>

              <a href="#projects" className="hover:text-indigo-400">
                Projects
              </a>

              <a href="#experience" className="hover:text-indigo-400">
                Experience
              </a>

              <a href="#skills" className="hover:text-indigo-400">
                Skills
              </a>

              <a href="#contact" className="hover:text-indigo-400">
                Contact
              </a>

            </div>

          </div>

          {/* RESOURCES */}
          <div>

            <h3 className="text-3xl font-semibold mb-8">
              Resources
            </h3>

            <div className="flex flex-col gap-5 text-xl">

              <a
                href="https://github.com/Aditi9898"
                target="_blank"
                rel="noreferrer"
                className="hover:text-indigo-400"
              >
                GitHub Profile
              </a>

              <a
                href="https://www.linkedin.com/in/aditi-choudhary-699513190/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-indigo-400"
              >
                LinkedIn
              </a>

              <a
                href="mailto:choudharyaditi409@gmail.com"
                className="hover:text-indigo-400"
              >
                Email Me
              </a>

            </div>

          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 mt-20 pt-10 flex justify-between items-center">

          <p className="text-slate-400 text-lg">
            © 2026 Aditi Choudhary. All rights reserved.
          </p>

          <a
            href="#home"
            className="
              w-14
              h-14
              rounded-full
              bg-slate-800
              flex
              items-center
              justify-center
              hover:bg-indigo-600
              transition
            "
          >
            <FaArrowUp size={20} />
          </a>

        </div>

      </div>
    </footer>
  );
}