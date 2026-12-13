export const metadata = {
  title: {
    absolute: "Privacy Policy — SolutionsDirectesPro",
  },
  description:
    "Privacy Policy for SolutionsDirectesPro.com. Learn how we collect, use, and protect your personal information.",
  alternates: {
    canonical: "https://solutionsdirectespro.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy — SolutionsDirectesPro",
    description:
      "Privacy Policy for SolutionsDirectesPro.com. Learn how we collect, use, and protect your personal information.",
    url: "https://solutionsdirectespro.com/privacy-policy",
    siteName: "SolutionsDirectesPro",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy — SolutionsDirectesPro",
    description:
      "Privacy Policy for SolutionsDirectesPro.com. Learn how we collect, use, and protect your personal information.",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "2rem 1.5rem",
        lineHeight: "1.8",
        color: "#1a1a2e",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "0.5rem", color: "#0f0f23" }}>
        Privacy Policy
      </h1>
      <p style={{ color: "#555", marginBottom: "2rem", fontSize: "0.95rem" }}>
        <strong>Last updated:</strong> December 13, 2026
      </p>

      <p>
        This Privacy Policy explains how SolutionsDirectesPro.com
        (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses, and
        protects information when you visit our website. By using our site, you
        agree to the practices described in this policy.
      </p>

      <h2 style={sectionStyle}>1. Information We Collect</h2>
      <p>We may collect the following types of information:</p>
      <ul style={listStyle}>
        <li>
          <strong>Information you provide voluntarily:</strong> When you
          subscribe to our newsletter or take one of our quizzes, you may
          provide your email address and quiz responses.
        </li>
        <li>
          <strong>Automatically collected information:</strong> When you visit
          our site, we automatically collect certain data through cookies and
          similar technologies, including your IP address, browser type,
          operating system, referring URLs, pages viewed, time spent on pages,
          and other browsing behavior.
        </li>
      </ul>

      <h2 style={sectionStyle}>2. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul style={listStyle}>
        <li>Operate, maintain, and improve our website</li>
        <li>
          Send you newsletters and communications if you have opted in (you can
          unsubscribe at any time)
        </li>
        <li>Analyze website traffic and usage patterns</li>
        <li>Display relevant advertisements</li>
        <li>Personalize your experience on our site</li>
        <li>Comply with legal obligations</li>
      </ul>

      <h2 style={sectionStyle}>3. Google Analytics</h2>
      <p>
        We use Google Analytics (measurement ID: G-YP5H9S9B8G) to analyze
        website traffic. Google Analytics collects information such as how often
        users visit our site, what pages they visit, and what other sites they
        used prior to coming to our site. We use this information solely to
        improve our website.
      </p>
      <p>
        Google&apos;s ability to use and share information collected by Google
        Analytics is restricted by the{" "}
        <a
          href="https://marketingplatform.google.com/about/analytics/terms/us/"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Google Analytics Terms of Service
        </a>{" "}
        and the{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Google Privacy Policy
        </a>
        . You can opt out by installing the{" "}
        <a
          href="https://tools.google.com/dlpage/gaoptout"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Google Analytics Opt-out Browser Add-on
        </a>
        .
      </p>

      <h2 style={sectionStyle}>4. Google AdSense</h2>
      <p>
        We use Google AdSense to display advertisements on our site. Google
        AdSense may use cookies and web beacons to collect data about your visits
        to this and other websites in order to provide advertisements about goods
        and services that may interest you.
      </p>
      <p>
        You may opt out of personalized advertising by visiting{" "}
        <a
          href="https://www.google.com/settings/ads"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Google Ads Settings
        </a>
        . Alternatively, you can opt out of some third-party vendors&apos; use
        of cookies by visiting{" "}
        <a
          href="https://www.aboutads.info/choices/"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          www.aboutads.info/choices
        </a>
        .
      </p>

      <h2 style={sectionStyle}>5. Newsletter and Email Communications</h2>
      <p>
        If you subscribe to our newsletter, your email address is stored and
        managed through MailerLite, our email service provider. We use your email
        address solely to send you the content you signed up for, including book
        recommendations, new content notifications, and occasional promotional
        materials.
      </p>
      <p>
        You can unsubscribe at any time by clicking the &quot;unsubscribe&quot;
        link included in every email. For questions, contact us at{" "}
        <a href="mailto:contact@solutionsdirectespro.com" style={linkStyle}>
          contact@solutionsdirectespro.com
        </a>
        .
      </p>
      <p>
        For more information, review the{" "}
        <a
          href="https://www.mailerlite.com/legal/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          MailerLite Privacy Policy
        </a>
        .
      </p>

      <h2 style={sectionStyle}>6. Affiliate Links and Third-Party Services</h2>
      <p>
        Our site contains affiliate links to third-party platforms, including
        Amazon, Google Play Books, Gumroad, and Etsy. When you click on these
        links and make a purchase, we may earn a commission at no additional cost
        to you.
      </p>
      <p>
        Solutions Directes Pro is a participant in the Amazon Services LLC
        Associates Program, an affiliate advertising program designed to provide
        a means for sites to earn advertising fees by advertising and linking to
        Amazon.com and affiliated sites.
      </p>
      <p>
        These third-party platforms have their own privacy policies:
      </p>
      <ul style={listStyle}>
        <li>
          <a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=468496" target="_blank" rel="noopener noreferrer" style={linkStyle}>
            Amazon Privacy Notice
          </a>
        </li>
        <li>
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={linkStyle}>
            Google Privacy Policy
          </a>
        </li>
        <li>
          <a href="https://gumroad.com/privacy" target="_blank" rel="noopener noreferrer" style={linkStyle}>
            Gumroad Privacy Policy
          </a>
        </li>
        <li>
          <a href="https://www.etsy.com/legal/privacy/" target="_blank" rel="noopener noreferrer" style={linkStyle}>
            Etsy Privacy Policy
          </a>
        </li>
      </ul>

      <h2 style={sectionStyle}>7. Cookies</h2>
      <p>
        Our website uses cookies — small text files stored on your device — to
        enhance your browsing experience:
      </p>
      <ul style={listStyle}>
        <li>
          <strong>Essential cookies:</strong> Required for the basic
          functionality of our website.
        </li>
        <li>
          <strong>Analytics cookies:</strong> Used by Google Analytics to help us
          understand how visitors interact with our site.
        </li>
        <li>
          <strong>Advertising cookies:</strong> Used by Google AdSense and its
          partners to serve relevant advertisements.
        </li>
      </ul>
      <p>
        You can control and manage cookies through your browser settings. Note
        that disabling cookies may affect certain features of our site.
      </p>

      <h2 style={sectionStyle}>8. Data Security</h2>
      <p>
        We take reasonable measures to protect the information collected through
        our website. However, no method of transmission over the internet or
        electronic storage is 100% secure. While we strive to use commercially
        acceptable means to protect your information, we cannot guarantee its
        absolute security.
      </p>

      <h2 style={sectionStyle}>9. Children&apos;s Privacy</h2>
      <p>
        Our website is not directed at children under the age of 13. We do not
        knowingly collect personal information from children under 13. If we
        become aware that we have inadvertently collected such information, we
        will take steps to delete it as quickly as possible.
      </p>

      <h2 style={sectionStyle}>10. Your Rights</h2>
      <p>Depending on your location, you may have the right to:</p>
      <ul style={listStyle}>
        <li>Access the personal data we hold about you</li>
        <li>Request correction of inaccurate data</li>
        <li>Request deletion of your data</li>
        <li>Object to or restrict our processing of your data</li>
        <li>Withdraw consent at any time (e.g., unsubscribe from emails)</li>
      </ul>
      <p>
        To exercise any of these rights, please contact us at{" "}
        <a href="mailto:contact@solutionsdirectespro.com" style={linkStyle}>
          contact@solutionsdirectespro.com
        </a>
        .
      </p>

      <h2 style={sectionStyle}>
        11. AVP Global Sales Engine — Google API and YouTube API Services
      </h2>
      <p>
        We operate an internal application called AVP Global Sales Engine that
        uses{" "}
        <a
          href="https://developers.google.com/youtube/terms/api-services-terms-of-service"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          YouTube API Services
        </a>{" "}
        and other Google API Services to manage and analyze our YouTube channels.
        This application is used solely by us for our own content management
        purposes and does not collect, store, or process any end-user data from
        visitors of this website.
      </p>
      <p>
        Our use of information received from Google APIs adheres to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. Specifically:
      </p>
      <ul style={listStyle}>
        <li>
          We only use Google API data for the purposes described in this policy
          (managing our own YouTube channels and content).
        </li>
        <li>
          We do not transfer Google API data to third parties, except as
          necessary to provide or improve our services, to comply with applicable
          laws, or as part of a merger, acquisition, or sale of assets (with
          prior user notification).
        </li>
        <li>We do not use Google API data for serving advertisements.</li>
        <li>
          We do not allow humans to read Google API data, except with the
          user&apos;s affirmative agreement, for security purposes, to comply
          with applicable laws, or when the data is aggregated and anonymized for
          internal operations.
        </li>
      </ul>
      <p>
        You can revoke our access to your Google data at any time via the{" "}
        <a
          href="https://security.google.com/settings/security/permissions"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Google Security Permissions page
        </a>
        . For questions about our use of Google API data, contact us at{" "}
        <a href="mailto:decoderlesgens@gmail.com" style={linkStyle}>
          decoderlesgens@gmail.com
        </a>
        .
      </p>
      <p>
        For more information, please refer to the{" "}
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Google Privacy Policy
        </a>
        .
      </p>

      <h2 style={sectionStyle}>12. Changes to This Privacy Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be
        posted on this page with an updated &quot;Last updated&quot; date. We
        encourage you to review this Privacy Policy periodically.
      </p>

      <h2 style={sectionStyle}>13. Contact Us</h2>
      <p>
        If you have any questions or concerns about this Privacy Policy, please
        contact us at:
      </p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:contact@solutionsdirectespro.com" style={linkStyle}>
          contact@solutionsdirectespro.com
        </a>
        <br />
        <strong>Website:</strong>{" "}
        <a href="https://solutionsdirectespro.com" style={linkStyle}>
          solutionsdirectespro.com
        </a>
      </p>
    </div>
  );
}

const sectionStyle = {
  fontSize: "1.35rem",
  fontWeight: 600,
  marginTop: "2rem",
  marginBottom: "0.75rem",
  color: "#0f0f23",
};

const listStyle = {
  paddingLeft: "1.5rem",
  marginTop: "0.5rem",
  marginBottom: "1rem",
};

const linkStyle = {
  color: "#2563eb",
  textDecoration: "underline",
};
