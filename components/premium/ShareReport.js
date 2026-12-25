
import React, { useEffect, useState, useRef } from "react";
import { X } from "lucide-react";
import html2canvas from "html2canvas";

export default function ShareReportModal({
    open,
    onClose,
    skills = [],
    reportData,
    selectedPlatform,
    setSelectedPlatform,
    platforms = []
}) {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isGenerating, setIsGenerating] = useState(false);
    const reportCardRef = useRef(null);

    const activePlatform = selectedPlatform || platforms[0];

    useEffect(() => {
        if (!open || skills.length === 0) return;

        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % skills.length);
        }, 8000);

        return () => clearInterval(timer);
    }, [open, skills]);

    useEffect(() => {
        if (!open) setActiveSlide(0);
    }, [open]);

    if (!open) return null;

    const current = skills[activeSlide];

    // Generate actual report image
    const generateReportImage = async () => {
        if (!reportCardRef.current) {
            throw new Error("Report preview is not available.");
        }

        const canvas = await html2canvas(reportCardRef.current, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#F5F7FF",
            logging: false,
        });

        return new Promise((resolve, reject) => {
            canvas.toBlob((blob) => {
                if (blob) resolve(blob);
                else reject(new Error("Unable to generate report image."));
            }, "image/png");
        });
    };

    // Download report image
    const downloadReportImage = (blob) => {
        const imageUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = imageUrl;
        link.download = `MockMingle-Interview-Report-${Date.now()}.png`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(imageUrl), 1000);
    };

    // LinkedIn sharing
    const handleLinkedInShare = async () => {
        let linkedInWindow = null;

        try {
            setIsGenerating(true);

            // Open LinkedIn during the user click to avoid popup blocking
            linkedInWindow = window.open(
                "https://www.linkedin.com/feed/",
                "_blank"
            );

            // Generate report image
            const imageBlob = await generateReportImage();

            // Download image
            downloadReportImage(imageBlob);

            // Keep LinkedIn open for manual image upload
            if (!linkedInWindow) {
                window.location.href = "https://www.linkedin.com/feed/";
            }

        } catch (error) {
            console.error("LinkedIn sharing error:", error);

            if (linkedInWindow && !linkedInWindow.closed) {
                linkedInWindow.close();
            }

            alert("Unable to generate report image. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    // Save report image
    const handleSaveReport = async () => {
        try {
            setIsGenerating(true);

            const imageBlob = await generateReportImage();
            downloadReportImage(imageBlob);

        } catch (error) {
            console.error("Report download error:", error);
            alert("Unable to download report. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    // Handle selected platform
    const handleShare = () => {
        if (activePlatform?.name?.toLowerCase() === "linkedin") {
            handleLinkedInShare();
        }
    };

    const reportDate = reportData?.createdAt
        ? new Date(reportData.createdAt).toLocaleDateString()
        : "N/A";

    return (
        <>
            {/* Share Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden">

                    {/* Header */}
                    <div className="flex items-center justify-between border-b px-5 py-4">
                        <h3 className="font-semibold text-lg">
                            Share Your Report
                        </h3>

                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                                <img
                                    src="/MM_LOGO.png"
                                    alt="MockMingle"
                                    className="h-6 w-6 object-contain"
                                />

                                <h2 className="text-[15px] font-bold bg-gradient-to-r from-[#215AB9] to-[#33B29C] bg-clip-text text-transparent">
                                    MockMingle
                                </h2>
                            </div>

                            <button
                                onClick={onClose}
                                className="rounded-full p-1.5 transition hover:bg-gray-100"
                            >
                                <X size={18} className="text-gray-500" />
                            </button>
                        </div>
                    </div>

                    {/* Platforms - all remain visible */}
                    <div className="flex justify-around border-b py-3">
                        {platforms.map((platform) => (
                            <button
                                key={platform.id}
                                onClick={() => setSelectedPlatform(platform)}
                                className={`flex flex-col items-center text-xs transition ${
                                    activePlatform?.id === platform.id
                                        ? platform.text
                                        : "text-gray-900"
                                }`}
                            >
                                <img
                                    src={platform.icon}
                                    alt={platform.name}
                                    className="h-5 w-5 mb-1"
                                />

                                {platform.name}
                            </button>
                        ))}
                    </div>

                    {/* Preview */}
                    <div className="p-5">

                        <div className="rounded-xl border border-[#B794F6] p-4">

                            <h4 className="font-semibold text-black">
                                {current?.skill} - {current?.score}/10
                            </h4>

                            <p className="text-xs text-[#4A4A4A] mt-2 leading-relaxed line-clamp-4">
                                {current?.detailedFeedback}
                            </p>

                            {!!current?.opportunities?.length && (
                                <>
                                    <h5 className="font-semibold text-sm mt-4 mb-2">
                                        Key Opportunities
                                    </h5>

                                    <ul className="space-y-2">
                                        {current.opportunities.slice(0, 2).map((item, index) => (
                                            <li
                                                key={index}
                                                className="flex gap-2 text-xs text-gray-700"
                                            >
                                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-black flex-shrink-0" />
                                                <span className="line-clamp-4">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </div>

                        {/* Slider Dots */}
                        <div className="my-5 flex justify-center gap-2">
                            {skills.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveSlide(index)}
                                    className={`transition-all duration-300 rounded-full ${
                                        activeSlide === index
                                            ? "w-6 h-2 bg-[#6F24E8]"
                                            : "w-2 h-2 bg-gray-300"
                                    }`}
                                />
                            ))}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3">

                            <button
                                onClick={handleShare}
                                disabled={isGenerating || activePlatform?.name?.toLowerCase() !== "linkedin"}
                                className={`flex-1 rounded-lg py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60 ${
                                    activePlatform?.color || "bg-[#2855B8]"
                                }`}
                            >
                                {isGenerating
                                    ? "Generating Report..."
                                    : `Share on ${activePlatform?.name || "Platform"}`}
                            </button>

                            <button
                                onClick={handleSaveReport}
                                disabled={isGenerating}
                                className="rounded-lg border px-5 text-sm font-medium hover:bg-gray-50 disabled:opacity-60"
                            >
                                Save
                            </button>

                        </div>
                    </div>
                </div>
            </div>

            {/* Hidden Report Image Template */}
            <div
                ref={reportCardRef}
                style={{
                    position: "fixed",
                    left: "-12000px",
                    top: 0,
                    width: "1080px",
                    padding: "60px",
                    background: "#F5F7FF",
                    fontFamily: "Arial, sans-serif",
                    color: "#263247",
                }}
            >
                {/* Branding */}
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <img
                            src="/MM_LOGO.png"
                            alt="MockMingle"
                            crossOrigin="anonymous"
                            style={{ width: 65, height: 65, objectFit: "contain" }}
                        />

                        <div>
                            <h1 style={{
                                fontSize: "36px",
                                fontWeight: "bold",
                                color: "#2855B8"
                            }}>
                                MockMingle
                            </h1>

                            <p style={{ color: "#64748B", fontSize: "18px" }}>
                                Interview Performance Report
                            </p>
                        </div>
                    </div>

                    <div style={{
                        background: "#E9EFFF",
                        padding: "14px 22px",
                        borderRadius: "12px",
                        color: "#2855B8",
                        fontWeight: "bold"
                    }}>
                        MY PROGRESS
                    </div>
                </div>

                {/* Report Heading */}
                <div style={{
                    background: "#FFFFFF",
                    borderRadius: "24px",
                    padding: "35px",
                    marginBottom: "28px"
                }}>
                    <p style={{
                        color: "#64748B",
                        fontSize: "17px",
                        marginBottom: "10px"
                    }}>
                        INTERVIEW PERFORMANCE
                    </p>

                    <h2 style={{
                        fontSize: "34px",
                        fontWeight: "bold",
                        marginBottom: "15px"
                    }}>
                        {reportData?.role || "Interview Report"}
                    </h2>

                    <p style={{ color: "#64748B", fontSize: "18px" }}>
                        Report Date: {reportDate}
                    </p>

                    <div style={{
                        marginTop: "25px",
                        padding: "25px",
                        borderRadius: "18px",
                        background: "#E9EFFF"
                    }}>
                        <p style={{
                            color: "#64748B",
                            fontSize: "17px",
                            fontWeight: "bold"
                        }}>
                            OVERALL SCORE
                        </p>

                        <div style={{
                            fontSize: "58px",
                            fontWeight: "bold",
                            color: "#2855B8",
                            marginTop: "8px"
                        }}>
                            {reportData?.overallScore ?? 0}
                            <span style={{ fontSize: "26px", color: "#64748B" }}>
                                /50
                            </span>
                        </div>
                    </div>
                </div>

                {/* Skill Analysis */}
                <div style={{
                    background: "#FFFFFF",
                    borderRadius: "24px",
                    padding: "35px",
                    marginBottom: "28px"
                }}>
                    <h2 style={{
                        fontSize: "28px",
                        fontWeight: "bold",
                        marginBottom: "25px"
                    }}>
                        Skill Analysis
                    </h2>

                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "18px"
                    }}>
                        {skills.map((skill, index) => (
                            <div
                                key={index}
                                style={{
                                    padding: "22px",
                                    borderRadius: "15px",
                                    background: "#F5F7FF",
                                    border: "1px solid #E5EAF5"
                                }}
                            >
                                <p style={{
                                    fontSize: "19px",
                                    fontWeight: "bold",
                                    marginBottom: "10px"
                                }}>
                                    {skill.skill}
                                </p>

                                <p style={{
                                    fontSize: "28px",
                                    color: "#2855B8",
                                    fontWeight: "bold"
                                }}>
                                    {skill.score}/10
                                </p>

                                <p style={{
                                    fontSize: "15px",
                                    color: "#64748B",
                                    marginTop: "8px"
                                }}>
                                    {skill.status}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Key Opportunities */}
                <div style={{
                    background: "#FFFFFF",
                    borderRadius: "24px",
                    padding: "35px",
                    marginBottom: "28px"
                }}>
                    <h2 style={{
                        fontSize: "28px",
                        fontWeight: "bold",
                        marginBottom: "20px"
                    }}>
                        Key Opportunities
                    </h2>

                    {skills.map((skill, index) => (
                        skill.opportunities?.length > 0 && (
                            <div key={index} style={{ marginBottom: "20px" }}>
                                <h3 style={{
                                    fontSize: "19px",
                                    fontWeight: "bold",
                                    marginBottom: "8px",
                                    color: "#2855B8"
                                }}>
                                    {skill.skill}
                                </h3>

                                {skill.opportunities.slice(0, 3).map((item, i) => (
                                    <p
                                        key={i}
                                        style={{
                                            fontSize: "17px",
                                            lineHeight: 1.6,
                                            color: "#475569",
                                            marginBottom: "7px"
                                        }}
                                    >
                                        • {item}
                                    </p>
                                ))}
                            </div>
                        )
                    ))}
                </div>

                {/* Footer */}
                <div style={{
                    textAlign: "center",
                    padding: "25px",
                    color: "#2855B8",
                    fontSize: "19px",
                    fontWeight: "bold"
                }}>
                    Keep Learning. Keep Improving. Keep Growing.
                    <p style={{
                        fontSize: "15px",
                        color: "#64748B",
                        marginTop: "10px"
                    }}>
                        www.mockmingle.in
                    </p>
                </div>
            </div>
        </>
    );
}
