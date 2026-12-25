{
  /* <div className="flex justify-between items-center p-3 bg-[#29064b] rounded-lg cursor-pointer">
              <span className="text-sm">⚙️ Mode (Dark & Light)</span>
              <label className="relative inline-block w-10 h-6">
                <input type="checkbox" className="opacity-0 w-0 h-0" />
                <span className="absolute inset-0 bg-gray-400 rounded-full transition-all"></span>
                <span className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform transform"></span>
              </label>
            </div> */
}
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FaUserEdit,
  FaLock,
  FaShare,
  FaInfoCircle,
  FaClipboardList,
} from "react-icons/fa";
import { IoIosArrowBack, IoMdSettings } from "react-icons/io";
import { BsBarChartFill, BsFileEarmarkText } from "react-icons/bs";
import { MdOutlineVerified } from "react-icons/md";
import { useRouter } from "next/router";
import InterviewProgress from "../components/InterviewProgress";
import PrivacyPolicy from "../components/Policy";
export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
    profileImg: "",
    no_of_interviews: 1,
    no_of_interviews_completed: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      router.push("/login");
    } else {
      const userFromStorage = JSON.parse(localStorage.getItem("user"));
      if (userFromStorage) {
        setUser(userFromStorage);
        setEmail(userFromStorage.email || ""); // Initialize email here directly
      }
    }
  }, []);
  useEffect(() => {
    setIsLoading(true);
    // Fetch user data from localStorage first
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setUserData({
        fullName: user.fullName,
        email: user.email,
        profileImg: user.profileImg || "/default-avatar.png", // Default avatar if none exists
        no_of_interviews: user.no_of_interviews || 1,
        no_of_interviews_completed: user.no_of_interviews_completed || 0,
      });

      // Also fetch latest user data from the server to get up-to-date interview stats
      const fetchUserData = async () => {
        try {
          // First try to get the user stats specifically
          const statsResponse = await fetch(
            `${process.env.NEXT_PUBLIC_HOST || ""}/api/getUserStats?email=${encodeURIComponent(user.email)}`,
          );

          if (statsResponse.ok) {
            const statsData = await statsResponse.json();
            if (statsData.success && statsData.stats) {
              // Update interview stats in local state
              setUserData((prevData) => ({
                ...prevData,
                no_of_interviews: statsData.stats.no_of_interviews || 1,
                no_of_interviews_completed:
                  statsData.stats.no_of_interviews_completed || 0,
              }));

              // Also update user in local storage with these stats
              const updatedUser = {
                ...user,
                no_of_interviews: statsData.stats.no_of_interviews || 1,
                no_of_interviews_completed:
                  statsData.stats.no_of_interviews_completed || 0,
              };
              localStorage.setItem("user", JSON.stringify(updatedUser));
            }
          } else {
            // Fallback to the editStudentProfile API
            const response = await fetch(
              `${process.env.NEXT_PUBLIC_HOST || ""}/api/editStudentProfile`,
              {
                method: "PUT",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  email: user.email,
                  updatedData: {},
                }),
              },
            );

            if (response.ok) {
              const data = await response.json();
              if (data.user) {
                // Update local storage with latest user data
                localStorage.setItem("user", JSON.stringify(data.user));

                // Update state
                setUserData((prevData) => ({
                  ...prevData,
                  no_of_interviews: data.user.no_of_interviews || 1,
                  no_of_interviews_completed:
                    data.user.no_of_interviews_completed || 0,
                }));
              }
            }
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        } finally {
          setIsLoading(false);
        }
      };

      fetchUserData();
    }
  }, []);
  const goBack = () => {
    router.push("/dashboard"); // This will take the user to the previous page
  };
const handleShareApp = async () => {
  const shareData = {
    title: "MockMingle",
    text: "Prepare for your interviews with MockMingle. Explore mock interviews and improve your interview skills!",
    url: "https://www.mockmingle.in/",
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(shareData.url);
      alert("App link copied successfully!");
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      console.error("Error sharing app:", error);
    }
  }
};
  return (
    <div className="relative min-h-screen bg-[#F4F6FF] text-[#263247]">
      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5EAF5] bg-white/95 px-6 py-4 shadow-sm backdrop-blur-md">
        <div
          onClick={goBack}
          className="cursor-pointer text-2xl text-[#2855B8] transition-all hover:-translate-x-1 hover:text-[#6C5CE7]"
        >
          <IoIosArrowBack />
        </div>

        <h1 className="text-xl font-bold text-[#263247]">My Profile</h1>

        <div className="w-5" />
      </div>

      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="h-14 w-14 animate-spin rounded-full border-4 border-[#DCE5FF] border-t-[#2855B8]" />
        </div>
      ) : (
        <div className="mx-auto max-w-4xl px-4 py-8">
          {/* Profile Card */}
          <div className="mb-8 overflow-hidden rounded-2xl border border-[#E5EAF5] bg-white shadow-[0_4px_20px_rgba(40,85,184,0.07)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(40,85,184,0.12)]">
            <div className="p-6">
              <div className="flex flex-col items-center gap-6 md:flex-row">
                {/* Profile Image */}
                <div className="relative shrink-0">
                  <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-[#DCE5FF] shadow-lg shadow-blue-100">
                    <img
                      src={userData.profileImg || "/default-avatar.png"}
                      alt="Profile"
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/default-avatar.png";
                      }}
                    />
                  </div>

                  <div className="absolute bottom-0 right-0 rounded-full border-2 border-white bg-[#2855B8] p-1.5">
                    <MdOutlineVerified className="text-lg text-white" />
                  </div>
                </div>

                {/* User Information */}
                <div className="md:flex-1 text-center md:text-left">
                  <h2 className="mb-1 text-2xl font-bold text-[#263247]">
                    {userData.fullName || "User"}
                  </h2>

                  <p className="mb-5 flex items-center justify-center text-sm text-slate-500 md:justify-start">
                    <span className="mr-2 h-2 w-2 rounded-full bg-emerald-500" />
                    {userData.email}
                  </p>

                  {/* Interview Statistics */}
                  <div className="rounded-xl border border-[#E5EAF5] bg-[#F8FAFF] p-4">
                    <h3 className="mb-3 flex items-center text-sm font-bold tracking-wide text-[#2855B8]">
                      <BsBarChartFill className="mr-2" />
                      INTERVIEW STATISTICS
                    </h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-xl border border-[#E5EAF5] bg-white p-3 text-center shadow-sm">
                        <p className="mb-1 text-xs font-medium text-slate-500">
                          AVAILABLE
                        </p>
                        <p className="text-xl font-bold text-[#2855B8]">
                          {userData.no_of_interviews -
                            userData.no_of_interviews_completed}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#E5EAF5] bg-white p-3 text-center shadow-sm">
                        <p className="mb-1 text-xs font-medium text-slate-500">
                          COMPLETED
                        </p>
                        <p className="text-xl font-bold text-[#2855B8]">
                          {userData.no_of_interviews_completed}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <InterviewProgress userData={userData} />
                    </div>

                    <Link href="/purchase-interviews">
                      <button className="mt-4 flex w-full items-center justify-center rounded-lg bg-[#2855B8] py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1F469E] hover:shadow-lg">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="mr-2 h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                        Buy More Interviews
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions Grid */}
          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* My Reports */}
            <Link href="/oldreport">
              <div className="group flex cursor-pointer items-center gap-4 rounded-xl border border-[#E5EAF5] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_10px_25px_rgba(40,85,184,0.10)]">
                <div className="rounded-full bg-[#E9EFFF] p-3 text-[#2855B8] transition-all duration-300 group-hover:bg-[#2855B8] group-hover:text-white">
                  <BsFileEarmarkText className="text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#263247] transition-colors group-hover:text-[#2855B8]">
                    My Reports
                  </h3>
                  <p className="text-xs text-slate-500">
                    View your interview reports
                  </p>
                </div>
              </div>
            </Link>

            {/* Edit Profile */}
            <Link href="/editProfile">
              <div className="group flex cursor-pointer items-center gap-4 rounded-xl border border-[#E5EAF5] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_10px_25px_rgba(40,85,184,0.10)]">
                <div className="rounded-full bg-[#E9EFFF] p-3 text-[#2855B8] transition-all duration-300 group-hover:bg-[#2855B8] group-hover:text-white">
                  <FaUserEdit className="text-xl" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#263247] transition-colors group-hover:text-[#2855B8]">
                    Edit Profile
                  </h3>
                  <p className="text-xs text-slate-500">
                    Update your personal information
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* Settings & Information */}
          <div className="mb-8 overflow-hidden rounded-xl border border-[#E5EAF5] bg-white shadow-sm">
            <div className="border-b border-[#E5EAF5] bg-[#F8FAFF] p-4">
              <h3 className="flex items-center font-semibold text-[#263247]">
                <IoMdSettings className="mr-2 text-[#2855B8]" />
                Settings & Information
              </h3>
            </div>

            <div className="divide-y divide-[#EDF0F7]">
              {/* Change Password */}
              {/* Change Password */}
              <Link href="/forgot-password">
                <div className="flex cursor-pointer items-center justify-between p-4 transition-colors hover:bg-[#F4F7FF]">
                  <div className="flex items-center gap-3">
                    <FaLock className="text-[#2855B8]" />
                    <span className="text-sm font-medium text-[#263247]">
                      Change Password
                    </span>
                  </div>
                  <span className="text-xl text-slate-400">›</span>
                </div>
              </Link>

              {/* About App */}
          
<Link href="/aboutApp">
  <div className="flex cursor-pointer items-center justify-between p-4 transition-colors hover:bg-[#F4F7FF]">
    <div className="flex items-center gap-3">
      <FaInfoCircle className="text-[#2855B8]" />
      <span className="text-sm font-medium text-[#263247]">
        About App
      </span>
    </div>
    <span className="text-xl text-slate-400">›</span>
  </div>
</Link>

              {/* Privacy Policy */}
              <div
                onClick={() => setShowPrivacyPolicy(true)}
                className="flex cursor-pointer items-center justify-between p-4 transition-colors hover:bg-[#F4F7FF]"
              >
                <div className="flex items-center gap-3">
                  <FaLock className="text-[#2855B8]" />
                  <span className="text-sm font-medium text-[#263247]">
                    Privacy Policy
                  </span>
                </div>
                <span className="text-xl text-slate-400">›</span>
              </div>

              {/* Share App */}
             
<div
  onClick={handleShareApp}
  className="flex cursor-pointer items-center justify-between p-4 transition-colors hover:bg-[#F4F7FF]"
>
  <div className="flex items-center gap-3">
    <FaShare className="text-[#2855B8]" />
    <span className="text-sm font-medium text-[#263247]">
      Share This App
    </span>
  </div>
  <span className="text-xl text-slate-400">›</span>
</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mb-8 mt-6 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/role">
              <button className="w-full rounded-full bg-[#2855B8] px-8 py-3 font-bold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1F469E] hover:shadow-xl sm:w-auto">
                Start New Interview
              </button>
            </Link>

            <Link href="/purchase-interviews">
              <button className="flex w-full items-center justify-center rounded-full border border-[#DCE5FF] bg-white px-8 py-3 font-bold text-[#2855B8] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#E9EFFF] hover:shadow-md sm:w-auto">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2 h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
                Buy More Interviews
              </button>
            </Link>
          </div>
        </div>
      )}
      {showPrivacyPolicy && (
        <PrivacyPolicy onClose={() => setShowPrivacyPolicy(false)} />
      )}
    </div>
  );
}
//   import { useEffect, useState } from "react";
// import { useRouter } from "next/router";

// export default function Profile() {
//   const [user, setUser] = useState(null);

//   const router = useRouter();
//   useEffect(() => {
//     const stored = localStorage.getItem("user");
//     if (stored) {
//       setUser(JSON.parse(stored));
//       router.push("/dashboard");
//     }
//   }, []);

//   if (!user) return <p className="text-center mt-10">Loading...</p>;

//   return (
//     <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded shadow">
//       <h2 className="text-2xl font-bold mb-4">Your Profile</h2>
//       <p><strong>Name:</strong> {user.fullName}</p>
//       <p><strong>Email:</strong> {user.email}</p>
//       <p><strong>Mobile:</strong> {user.mobileNo}</p>
//       <p><strong>Address:</strong> {user.address}</p>
//       <p><strong>Education:</strong> {user.education}</p>
//       <p><strong>College:</strong> {user.collageName}</p>
//       {user.profileImg && <img src={user.profileImg} alt="Profile" className="mt-4 w-32 h-32 rounded-full" />}
//     </div>
//   );
// }
