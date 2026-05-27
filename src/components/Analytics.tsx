// components/Analytics.tsx (optional - for scroll tracking)
import { useEffect } from "react";

export const Analytics = () => {
  useEffect(() => {
    // Example: Track page views
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100 && rect.bottom > 100) {
          // Section is visible - you can send analytics here
          console.log(`Viewing: ${section.id}`);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return null;
};