import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description: "How browser-saved My Plan data and site analytics are handled by Smoky Insider.",
};

export default function PrivacyPage() {
  return <PolicyPage title="Privacy Policy" description="My Plan data stays in your browser, while Vercel Web Analytics and Google Analytics provide site-usage analytics." path="/privacy" points={[
    "Saved planner-result identifiers use local storage so My Plan can display them later.",
    "The saved plan is not sent to a site database by this feature.",
    "Clearing browser storage removes the saved plan.",
    "Vercel Web Analytics collects aggregate page-view information for site performance reporting.",
    "Google Analytics is enabled with Measurement ID G-MPRKPD95C1 to measure page views, traffic sources and engagement. Google Analytics may use cookies or similar identifiers under Google's policies.",
    "Smoky Insider does not intentionally send names, email addresses, contact-message bodies or saved-plan content to Google Analytics as analytics event properties.",
    "If you join the email list, Smoky Insider sends the email address you supply to Resend to manage your subscription. You can unsubscribe using the link in each newsletter. You do not need to join to use the trip planner or read the parking guide.",
    "The featured YouTube video uses privacy-enhanced embedding and loads only when you choose Play video. At that point your browser connects to YouTube and YouTube may process information under its own privacy policy. Closing the video removes the player.",
    "When you choose the online contact or listing request, Google Forms collects the information you enter and stores it in an owner-restricted Google Workspace response sheet for review and follow-up. Response summaries are not public. Listing information is published only after verification; your reply email is not published. You can use the email or phone alternative instead.",
    "No custom Google Analytics conversion events are enabled as part of this initial setup.",
    "This policy must be reviewed before adding advertising personalization, account-based tracking or additional analytics data collection.",
  ]} />;
}
