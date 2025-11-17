import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Calculator
          </Button>
        </Link>

        <article className="prose prose-lg max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
            <p className="text-muted-foreground mb-4">
              The KFC Calorie Calculator is designed with your privacy in mind. We do not collect personal information such as names, email addresses, or contact details unless you voluntarily provide them through our contact form.
            </p>
            <p className="text-muted-foreground mb-4">
              We may collect non-personal information such as:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website addresses</li>
              <li>General geographic location (country/city level)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">
              The information we collect is used to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Improve our website functionality and user experience</li>
              <li>Analyze website traffic and usage patterns</li>
              <li>Respond to inquiries submitted through our contact form</li>
              <li>Maintain and optimize website performance</li>
              <li>Ensure website security</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Local Storage</h2>
            <p className="text-muted-foreground mb-4">
              Our calculator may use local storage in your browser to save your meal selections temporarily. This data is stored only on your device and is not transmitted to our servers. You can clear this data at any time by clearing your browser cache or using the reset function in the calculator.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Cookies</h2>
            <p className="text-muted-foreground mb-4">
              Our website may use cookies to enhance user experience. Cookies are small text files stored on your device that help us understand how you use our website. You can choose to disable cookies through your browser settings, though this may affect some website functionality.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Third-Party Services</h2>
            <p className="text-muted-foreground mb-4">
              We may use third-party services for analytics and website hosting. These services may collect information about your visit to our website. We encourage you to review the privacy policies of any third-party services we use.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Data Security</h2>
            <p className="text-muted-foreground mb-4">
              We implement appropriate technical and organizational measures to protect any information we collect. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Children's Privacy</h2>
            <p className="text-muted-foreground mb-4">
              Our website is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Your Rights</h2>
            <p className="text-muted-foreground mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-4">
              <li>Access any personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Opt-out of any future communications</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. External Links</h2>
            <p className="text-muted-foreground mb-4">
              Our website may contain links to external websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to read the privacy policies of any websites you visit.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Changes to Privacy Policy</h2>
            <p className="text-muted-foreground mb-4">
              We may update this privacy policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">11. Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us through our Contact Us page.
            </p>
          </section>

          <p className="text-sm text-muted-foreground mt-8">
            Last Updated: November 2025
          </p>
        </article>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
