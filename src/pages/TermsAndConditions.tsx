import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const TermsAndConditions = () => {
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
          <h1 className="text-4xl font-bold mb-8">Terms and Conditions</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground mb-4">
              By accessing and using the KFC Calorie Calculator website, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use this service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Use of Service</h2>
            <p className="text-muted-foreground mb-4">
              The KFC Calorie Calculator is provided as an informational tool to help users track and understand the nutritional content of KFC menu items. This service is provided free of charge for personal, non-commercial use.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Nutritional Information Accuracy</h2>
            <p className="text-muted-foreground mb-4">
              While we strive to provide accurate and up-to-date nutritional information based on KFC USA menu data, we cannot guarantee the absolute accuracy of all information. Nutritional values may vary based on preparation methods, regional differences, and recipe changes. Users should verify information directly with KFC for the most current data.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Disclaimer of Warranties</h2>
            <p className="text-muted-foreground mb-4">
              This website is provided "as is" without any representations or warranties, express or implied. We make no representations or warranties in relation to this website or the information provided on this website.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">5. Limitation of Liability</h2>
            <p className="text-muted-foreground mb-4">
              We will not be liable for any direct, indirect, or consequential loss or damage arising under these terms and conditions or in connection with our website. This includes any dietary decisions made based on the information provided through our calculator.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Medical Disclaimer</h2>
            <p className="text-muted-foreground mb-4">
              The nutritional information and tools provided on this website are not intended as medical advice. Please consult with a healthcare professional or registered dietitian before making significant changes to your diet, especially if you have specific health conditions or dietary requirements.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">7. Intellectual Property</h2>
            <p className="text-muted-foreground mb-4">
              Unless otherwise stated, we own the intellectual property rights for all material on KFC Calorie Calculator. KFC and related trademarks are owned by their respective companies. This website is not affiliated with or endorsed by KFC Corporation.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. User Conduct</h2>
            <p className="text-muted-foreground mb-4">
              Users agree not to use this website in any way that causes, or may cause, damage to the website or impairment of the availability or accessibility of the website, or in any way which is unlawful, illegal, fraudulent, or harmful.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Modifications to Terms</h2>
            <p className="text-muted-foreground mb-4">
              We reserve the right to modify these terms and conditions at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website following any changes constitutes acceptance of those changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">10. Contact Information</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about these Terms and Conditions, please contact us through our Contact Us page.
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

export default TermsAndConditions;
