import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Head from 'next/head';
import { IoIosArrowBack } from 'react-icons/io';
import Script from 'next/script';

export default function PurchaseInterviews() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [interviewCount, setInterviewCount] = useState(1);
  const [user, setUser] = useState(null);
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const userFromStorage = localStorage.getItem('user');
    if (!userFromStorage) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userFromStorage));
  }, [router]);

  const handleCountChange = (e) => {
    const count = parseInt(e.target.value, 10);
    if (count > 0 && count <= 10) {
      setInterviewCount(count);
    }
  };

  const incrementCount = () => {
    if (interviewCount < 10) {
      setInterviewCount(interviewCount + 1);
    }
  };

  const decrementCount = () => {
    if (interviewCount > 1) {
      setInterviewCount(interviewCount - 1);
    }
  };

  const handlePayment = async () => {
    if (!user || !user.email) {
      setError('User information is missing. Please log in again.');
      return;
    }

    if (interviewCount <= 0) {
      setError('Please select at least 1 interview to purchase.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Create Razorpay order
      const response = await fetch('/api/createOrder', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user.email,
          interviewCount,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create order');
      }

      // Initialize Razorpay payment
      const options = {
        key: data.keyId,
        amount: data.amount * 100, // Display amount in paise
        currency: data.currency,
        name: 'SHAKKTII AI',
        description: `Purchase ${interviewCount} Interview${interviewCount > 1 ? 's' : ''}`,
        order_id: data.orderId,
        prefill: {
          name: data.name,
          email: data.email,
        },
        notes: data.notes,
        theme: {
          color: '#e600ff',
        },
        handler: async function (response) {
          setProcessingPayment(true);
          
          try {
            const verificationResponse = await fetch('/api/verifyPayment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                ...response,
                notes: data.notes,
              }),
            });

            const verificationData = await verificationResponse.json();

            if (!verificationResponse.ok) {
              throw new Error(verificationData.error || 'Payment verification failed');
            }

            // Update user data in localStorage
            if (verificationData.user) {
              const updatedUser = {
                ...user,
                no_of_interviews: verificationData.user.no_of_interviews,
                no_of_interviews_completed: verificationData.user.no_of_interviews_completed,
              };
              localStorage.setItem('user', JSON.stringify(updatedUser));
            }

            setSuccess(`Successfully purchased ${interviewCount} interview${interviewCount > 1 ? 's' : ''}!`);
            setTimeout(() => {
              router.push('/profile');
            }, 2000);
          } catch (error) {
            console.error('Payment verification error:', error);
            setError(error.message || 'Failed to verify payment');
          } finally {
            setProcessingPayment(false);
          }
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Payment initiation error:', error);
      setError(error.message || 'Failed to initiate payment');
    } finally {
      setLoading(false);
    }
  };

  return (

  <>
    <Head>
      <title>Purchase Interviews - SHAKKTII AI</title>
    </Head>

    <Script
      src="https://checkout.razorpay.com/v1/checkout.js"
      strategy="beforeInteractive"
    />

    <div className="min-h-screen bg-[#F4F6FF]">

      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5EAF5] bg-white/95 px-6 py-4 shadow-sm backdrop-blur-md">
        <Link href="/profile">
          <div className="cursor-pointer text-2xl text-[#2855B8] transition-all hover:-translate-x-1 hover:text-[#6C5CE7]">
            <IoIosArrowBack />
          </div>
        </Link>

        <h1 className="text-xl font-bold text-[#263247]">
          Purchase Interviews
        </h1>

        <div className="w-5" />
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-md px-4 py-10">

        {/* Purchase Card */}
        <div className="mb-6 overflow-hidden rounded-2xl border border-[#E5EAF5] bg-white p-6 shadow-[0_4px_20px_rgba(40,85,184,0.07)] transition-all duration-300 hover:shadow-[0_10px_30px_rgba(40,85,184,0.10)]">

          <h2 className="mb-6 text-center text-2xl font-bold text-[#263247]">
            Purchase Additional Interviews
          </h2>

          {/* Error Message */}
          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* Interview Quantity */}
          <div className="mb-6">

            <label className="mb-2 block text-sm font-semibold text-[#2855B8]">
              Number of Interviews
            </label>

            <div className="flex overflow-hidden rounded-lg border border-[#C9D8FA] bg-[#F8FAFF] focus-within:border-[#2855B8] focus-within:ring-2 focus-within:ring-[#2855B8]/10">

              <button
                onClick={decrementCount}
                disabled={interviewCount <= 1 || loading}
                className="bg-[#E9EFFF] px-5 py-2.5 font-semibold text-[#2855B8] transition-colors hover:bg-[#DCE5FF] disabled:cursor-not-allowed disabled:opacity-40"
              >
                -
              </button>

              <input
                type="number"
                min="1"
                max="10"
                value={interviewCount}
                onChange={handleCountChange}
                className="min-w-0 flex-grow bg-transparent py-2.5 text-center font-semibold text-[#263247] outline-none"
                disabled={loading}
              />

              <button
                onClick={incrementCount}
                disabled={interviewCount >= 10 || loading}
                className="bg-[#E9EFFF] px-5 py-2.5 font-semibold text-[#2855B8] transition-colors hover:bg-[#DCE5FF] disabled:cursor-not-allowed disabled:opacity-40"
              >
                +
              </button>

            </div>

            <p className="mt-2 text-xs text-slate-500">
              Maximum 10 interviews per transaction
            </p>
          </div>

          {/* Price Summary */}
          <div className="mb-6 rounded-xl border border-[#E5EAF5] bg-[#F8FAFF] p-4">

            <div className="mb-3 flex justify-between">
              <span className="text-sm text-slate-600">
                Price per Interview:
              </span>
              <span className="font-semibold text-[#263247]">
                ₹1.00
              </span>
            </div>

            <div className="mb-3 flex justify-between">
              <span className="text-sm text-slate-600">
                Quantity:
              </span>
              <span className="font-semibold text-[#263247]">
                {interviewCount}
              </span>
            </div>

            <div className="my-3 border-t border-[#DCE5FF]" />

            <div className="flex justify-between">
              <span className="font-bold text-[#2855B8]">
                Total:
              </span>
              <span className="text-lg font-bold text-[#2855B8]">
                ₹{interviewCount.toFixed(2)}
              </span>
            </div>

          </div>

          {/* Payment Button */}
          <button
            onClick={handlePayment}
            disabled={loading || processingPayment}
            className={`w-full rounded-lg py-3 font-bold text-white transition-all duration-300 ${
              loading || processingPayment
                ? "cursor-not-allowed bg-slate-400"
                : "bg-[#2855B8] shadow-md shadow-blue-200 hover:-translate-y-0.5 hover:bg-[#1F469E] hover:shadow-lg"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="-ml-1 mr-3 h-5 w-5 animate-spin text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Processing...
              </span>
            ) : processingPayment ? (
              "Verifying Payment..."
            ) : (
              `Pay ₹${interviewCount.toFixed(2)} Now`
            )}
          </button>

        </div>

        {/* Important Notes */}
        <div className="rounded-xl border border-[#E5EAF5] bg-white p-5 shadow-sm">

          <h3 className="mb-3 flex items-center gap-2 font-bold text-[#2855B8]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E9EFFF] text-sm">
              i
            </span>
            Note:
          </h3>

          <ul className="list-inside list-disc space-y-2 text-sm leading-relaxed text-slate-600 marker:text-[#2855B8]">
            <li>Each interview costs ₹1.00</li>
            <li>Interview credits never expire</li>
            <li>Payment processed securely via Razorpay</li>
            <li>
              Test credentials: Use any future date for expiry and any CVV
            </li>
          </ul>

        </div>

      </div>
    </div>
  </>
);

}
