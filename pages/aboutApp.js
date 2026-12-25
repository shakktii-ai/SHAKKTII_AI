
import Link from "next/link";
import {
  FaArrowLeft,
  FaBullseye,
  FaGraduationCap,
  FaUsers,
  FaChartLine,
  FaComments,
  FaTrophy,
  FaBriefcase,
  FaEnvelope,
  FaGlobe,
  FaCheckCircle,
} from "react-icons/fa";
import Image from "next/image";
export default function AboutApp() {
  const features = [
    {
      icon: <FaChartLine />,
      title: "Skill Gap Analysis",
      description:
        "Understand your strengths and areas for improvement through skill assessments and personalized performance reports.",
    },
    {
      icon: <FaBriefcase />,
      title: "Mock Interviews",
      description:
        "Practice realistic, role-based and time-bound interviews to prepare for technical, behavioral and professional interview rounds.",
    },
    {
      icon: <FaGraduationCap />,
      title: "Personalized Learning",
      description:
        "Follow personalized learning paths, recommended exercises and improvement milestones to develop your skills.",
    },
    {
      icon: <FaComments />,
      title: "Community & Discussions",
      description:
        "Connect with peers, mentors and professionals through discussion forums, knowledge sharing and interactive sessions.",
    },
    {
      icon: <FaTrophy />,
      title: "Gamified Learning",
      description:
        "Stay motivated with challenges, achievements, rewards and leaderboards while improving your skills.",
    },
    {
      icon: <FaUsers />,
      title: "Role-Based Preparation",
      description:
        "Prepare for different career paths with job-role-specific questions, real-world scenarios and adaptive practice.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6FF] text-[#263247]">

      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5EAF5] bg-white/95 px-6 py-4 shadow-sm backdrop-blur-md">
        <Link href="/profile">
          <span className="cursor-pointer text-2xl text-[#2855B8] hover:text-[#1F469E]">
            <FaArrowLeft />
          </span>
        </Link>

        <h1 className="text-xl font-bold">About App</h1>
        <div className="w-5" />
      </div>

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">

        {/* App Introduction */}
        <div className="rounded-2xl border border-[#E5EAF5] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E9EFFF]">
                    <div className="relative w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] md:w-[48px] md:h-[48px] shrink-0">
                      <Image
                        src="/MM_LOGO.png"
                        alt="MockMingle Logo"
                        fill
                        className="object-contain"
                      />
                    </div>
            
          </div>

                           <span className="text-xl font-bold bg-gradient-to-r from-[#215AB9] to-[#33B29C] bg-clip-text text-transparent hidden sm:inline">MockMingle</span>


          <p className="mt-3 text-sm font-medium text-slate-500">
            Learn. Practice. Improve. Succeed.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600">
            MockMingle is an interactive interview preparation and
            skill-development platform designed to help students and
            working professionals build confidence, strengthen their
            abilities and prepare for real-world career opportunities.
            Through mock interviews, skill assessments, personalized
            learning and performance insights, we make your journey
            towards professional growth more focused and effective.
          </p>
        </div>

        {/* Our Purpose */}
        <div className="rounded-2xl border border-[#E5EAF5] bg-white p-6 shadow-sm">
          <h3 className="mb-3 flex items-center gap-3 text-lg font-bold">
            <FaBullseye className="text-xl text-[#2855B8]" />
            Our Purpose
          </h3>

          <p className="text-sm leading-7 text-slate-600">
            We believe that effective preparation is the foundation
            of success. MockMingle aims to bridge the gap between
            learning and real-world performance by providing
            opportunities to practice, evaluate skills, identify
            improvement areas and grow with confidence.
          </p>
        </div>

        {/* Features */}
        <div className="rounded-2xl border border-[#E5EAF5] bg-white p-6 shadow-sm">
          <h3 className="mb-6 text-lg font-bold">
            What MockMingle Offers
          </h3>

          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9EFFF] text-lg text-[#2855B8]">
                  {feature.icon}
                </div>

                <div>
                  <h4 className="mb-2 font-semibold text-[#263247]">
                    {feature.title}
                  </h4>
                  <p className="text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Who Can Use */}
        <div className="rounded-2xl border border-[#E5EAF5] bg-white p-6 shadow-sm">
          <h3 className="mb-4 flex items-center gap-3 text-lg font-bold">
            <FaUsers className="text-xl text-[#2855B8]" />
            Who Can Use MockMingle?
          </h3>

          <div className="space-y-3">
            {[
              "Students preparing for placements and interviews.",
              "Graduates looking to begin their professional careers.",
              "Working professionals seeking career growth.",
              "Individuals looking to improve their interview and communication skills.",
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-[#2855B8]" />
                <p className="text-sm leading-6 text-slate-600">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Company Information */}
        <div className="rounded-2xl border border-[#E5EAF5] bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-bold">
            Developed By
          </h3>

          <p className="text-lg font-bold text-[#2855B8]">
            Shakktii AI
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            MockMingle is a platform developed by Shakktii AI,
            focused on making skill development and interview
            preparation more accessible, interactive and effective.
          </p>

          <div className="mt-5 space-y-4 border-t border-[#EDF0F7] pt-5">
            <a
              href="https://www.mockmingle.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-slate-600 hover:text-[#2855B8]"
            >
              <FaGlobe className="text-[#2855B8]" />
              www.mockmingle.in
            </a>

            <a
              href="mailto:info@shakktii.in"
              className="flex items-center gap-3 text-sm text-slate-600 hover:text-[#2855B8]"
            >
              <FaEnvelope className="text-[#2855B8]" />
              info@shakktii.in
            </a>
          </div>
        </div>

        

      </div>
    </div>
  );
}
