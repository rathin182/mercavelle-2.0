import VaultLayout from "@/components/layout/VaultLayout";

export default function PrivacyPolicy() {
  return (
    <VaultLayout title="Privacy Policy">
      <section className="space-y-6">
        <h2 className="text-xl text-white font-serif tracking-wide">1. Data Architecture</h2>
        <p>
          At MERCAVELLE, we treat your data with the same architectural precision as we do our digital transformations. We collect information only to provide the bespoke concierge services you request.
        </p>
      </section>
      
      <section className="space-y-6">
        <h2 className="text-xl text-white font-serif tracking-wide">2. Information Collection</h2>
        <p>
          When you engage with The Concierge or subscribe to The Weekly Muse, we collect your name, email, and brand details. This data is stored in secure, encrypted silos that serve as the foundation of our partnership.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl text-white font-serif tracking-wide">3. Third-Party Excellence</h2>
        <p>
          We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. Your data is your heritage, and we respect that boundary.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-xl text-white font-serif tracking-wide">4. Contact The Vault</h2>
        <p>
          For inquiries regarding your data, please contact our privacy officer at <span className="text-accent underline">vault@mercavelle.com</span>.
        </p>
      </section>
    </VaultLayout>
  );
}
