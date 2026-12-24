import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

const InterviewProgress = ({ userData = null }) => {
  const router = useRouter();
  const [interviewStats, setInterviewStats] = useState({
    no_of_interviews: 1,
    no_of_interviews_completed: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // First set stats from props or localStorage for immediate display
    if (userData) {
      setInterviewStats({
        no_of_interviews: userData.no_of_interviews || 1,
        no_of_interviews_completed: userData.no_of_interviews_completed || 0,
      });
    } else {
      const userFromStorage = JSON.parse(localStorage.getItem('user') || '{}');
      setInterviewStats({
        no_of_interviews: userFromStorage.no_of_interviews || 1,
        no_of_interviews_completed: userFromStorage.no_of_interviews_completed || 0,
      });
    }
    
    // Then fetch the latest data from the API
    fetchUserStats();
  }, [userData]);
  
  const fetchUserStats = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Get email from localStorage
      const userFromStorage = JSON.parse(localStorage.getItem('user') || '{}');
      const email = userFromStorage.email;
      
      if (!email) {
        setLoading(false);
        return;
      }
      
      // Try to fetch from API but don't break the component if it fails
      try {
        const response = await fetch(`/api/getUserStats?email=${encodeURIComponent(email)}`);
        
        if (response.ok) {
          const data = await response.json();
          
          if (data.success && data.stats) {
            // Update the stats with the latest data from the API
            setInterviewStats({
              no_of_interviews: data.stats.no_of_interviews || 1,
              no_of_interviews_completed: data.stats.no_of_interviews_completed || 0,
            });
            
            // Also update the user in localStorage for consistency
            const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
            const updatedUser = {
              ...currentUser,
              no_of_interviews: data.stats.no_of_interviews,
              no_of_interviews_completed: data.stats.no_of_interviews_completed
            };
            localStorage.setItem('user', JSON.stringify(updatedUser));
          }
        } else {
          // If API fails, use the user data from localStorage as fallback
          console.log('Using fallback user data from localStorage');
        }
      } catch (apiErr) {
        // If there's an error with the API, log it but don't break the component
        console.log('API request failed, using localStorage data instead');
      }
    } catch (err) {
      console.error('Error processing user stats:', err);
      setError('Unable to load interview statistics');
    } finally {
      setLoading(false);
    }
  };

  // Function to handle starting a new interview
  const handleStartInterview = () => {
    router.push('/role');
  };

  // Calculate completion percentage
  const completionPercentage = 
    (interviewStats.no_of_interviews_completed / Math.max(interviewStats.no_of_interviews, 1)) * 100;

  
return (
  <div className="relative mb-6 rounded-xl border border-[#DCE5FF] bg-[#EEF3FF] p-5 shadow-sm transition-all duration-300 hover:shadow-md">

    {/* Loading Spinner */}
    {loading && (
      <div className="absolute right-3 top-3">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#DCE5FF] border-t-[#2855B8]" />
      </div>
    )}

    {/* Heading */}
    <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-[#263247]">
      Interview Completion Progress
    </h2>

    {/* Completed Statistics */}
    <div className="mb-4 flex items-center justify-between gap-2">
      <span className="text-sm font-medium text-slate-600">
        Interviews Completed
      </span>

      <span className="text-base font-bold text-[#2855B8]">
        {interviewStats.no_of_interviews_completed} / {interviewStats.no_of_interviews}
      </span>
    </div>

    {/* Progress Bar */}
    <div className="mb-3 h-3 w-full overflow-hidden rounded-full bg-[#DCE5FF]">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#2855B8] to-[#6C5CE7] transition-all duration-500 ease-out"
        style={{ width: `${completionPercentage}%` }}
      />
    </div>

    {/* Percentage Labels */}
    <div className="flex justify-between text-xs font-medium text-slate-500">
      <span>0%</span>
      <span>50%</span>
      <span>100%</span>
    </div>

    {/* Progress Message */}
    <div className="mt-4 text-sm leading-relaxed text-slate-600">
      {interviewStats.no_of_interviews_completed === 0
        ? "You haven't completed any interviews yet. Start your first interview to see your progress!"
        : interviewStats.no_of_interviews_completed === interviewStats.no_of_interviews
          ? "Congratulations! You've completed all available interviews. Great job!"
          : `You've completed ${interviewStats.no_of_interviews_completed} out of ${interviewStats.no_of_interviews} interviews. Keep going!`}
    </div>

    {/* Start Interview Button */}
    {interviewStats.no_of_interviews_completed < interviewStats.no_of_interviews && (
      <div className="mt-5 text-center">
        <button
          onClick={handleStartInterview}
          className="rounded-lg bg-[#2855B8] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1F469E] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#2855B8]/30 focus:ring-offset-2"
        >
          Start Next Interview
        </button>
      </div>
    )}

  </div>
);

};

export default InterviewProgress;
