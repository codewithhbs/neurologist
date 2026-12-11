import { getPageMetadata } from '@/lib/seo';

export async function generateMetadata() {
  return getPageMetadata('/privacy-policy', { title: 'Privacy Policy', robots: { index: false } });
}

export default function PrivacyPolicy() {
  return (
    <section className="container-x py-16 max-w-3xl">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Privacy Policy
            </h1>

            <p className="text-sm text-slate-500">
              Neurocare Clinic
            </p>

            <p className="text-sm text-slate-500">
              Effective Date:{' '}
              <span className="font-medium text-slate-700">August 25, 2026</span>
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Intro */}
        <section className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <p className="text-base leading-7 text-slate-600">
            Neurocare Clinic ("Neurocare Clinic",
            "we", "us", or "our") respects your privacy and is committed to protecting
            your personal information.
          </p>

          <p className="mt-4 text-base leading-7 text-slate-600">
            This Privacy Policy explains how we collect, use, disclose, store, and protect
            information when you use our website, mobile application, appointment booking
            services, and other services provided by Neurocare Clinic
            (collectively, the "Services").
          </p>

          <p className="mt-4 text-base leading-7 text-slate-600">
            By using our Services, you agree to the practices described in this Privacy Policy.
          </p>

        </section>


        {/* 1 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            1. Information We Collect
          </h2>

          <p className="mt-4 leading-7">
            Depending on how you use our Services, we may collect the following information:
          </p>

          <h3 className="mt-6 text-lg font-semibold text-slate-900">
            Personal Information
          </h3>

          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
            <li>Full name</li>
            <li>Mobile/telephone number</li>
            <li>Email address</li>
            <li>Date of birth or age, where required for providing medical services</li>
            <li>Address or location information, where necessary</li>
            <li>Other contact details you voluntarily provide</li>
          </ul>

          <h3 className="mt-6 text-lg font-semibold text-slate-900">
            Appointment Information
          </h3>

          <p className="mt-3 leading-7">
            When you book or request an appointment, we may collect:
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
            <li>Preferred appointment date and time</li>
            <li>Service or treatment selected</li>
            <li>Appointment status and related information</li>
            <li>Information you provide in appointment notes or messages</li>
          </ul>

          <h3 className="mt-6 text-lg font-semibold text-slate-900">
            Health and Medical Information
          </h3>

          <p className="mt-3 leading-7">
            If you voluntarily provide information for consultation or treatment,
            we may collect information such as:
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
            <li>Medical and neurological history</li>
            <li>Medical history</li>
            <li>Symptoms or treatment-related information</li>
            <li>Previous treatment details</li>
            <li>Medical reports, scans, prescriptions, or other documents you choose to provide</li>
          </ul>

          <p className="mt-4 leading-7">
            We only use health-related information when reasonably necessary to provide,
            coordinate, or improve medical care and related services.
          </p>

          <h3 className="mt-6 text-lg font-semibold text-slate-900">
            Device and Technical Information
          </h3>

          <p className="mt-3 leading-7">
            When you use our website or application, certain technical information may be
            collected automatically, such as:
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
            <li>Device type and model</li>
            <li>Operating system</li>
            <li>App version</li>
            <li>IP address</li>
            <li>Browser type</li>
            <li>General usage information</li>
            <li>Error logs and diagnostic information</li>
          </ul>

        </section>


        {/* 2 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            2. How We Use Your Information
          </h2>

          <p className="mt-4 leading-7">
            We may use your information to:
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
            <li>Create and manage appointments</li>
            <li>Process appointment requests and bookings</li>
            <li>Contact you regarding your appointments</li>
            <li>Send appointment confirmations, reminders, cancellations, or updates</li>
            <li>Provide neurology consultations and treatment</li>
            <li>Maintain appropriate medical and treatment records</li>
            <li>Respond to your questions and requests</li>
            <li>Provide customer support</li>
            <li>Improve our website, application, and services</li>
            <li>Maintain security and prevent fraud, misuse, or unauthorized access</li>
            <li>Comply with applicable legal and regulatory requirements</li>
            <li>Communicate important service-related information</li>
          </ul>

          <p className="mt-4 leading-7">
            We will not use your personal information for purposes unrelated to the Services
            without a lawful basis or, where required, your consent.
          </p>

        </section>


        {/* 3 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            3. How We Share Your Information
          </h2>

          <p className="mt-4 leading-7">
            We do not sell or rent your personal information.
          </p>

          <p className="mt-4 leading-7">
            We may share information only when reasonably necessary for providing our Services
            or complying with applicable requirements. This may include sharing information with:
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
            <li>Authorized doctors, clinicians, and clinic staff involved in your care</li>
            <li>Service providers that help us operate our website, mobile application, appointment system, hosting, communications, or technical infrastructure</li>
            <li>Payment providers, if payment services are available and you make a payment</li>
            <li>Professional advisers where necessary</li>
            <li>Government authorities, regulators, courts, or law-enforcement agencies when required by applicable law</li>
            <li>Other parties when you specifically authorize or request us to share your information</li>
          </ul>

          <p className="mt-4 leading-7">
            Third-party service providers may process information only for the purposes for
            which they are engaged and subject to appropriate contractual or legal safeguards
            where applicable.
          </p>

        </section>


        {/* 4 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            4. Appointment Booking
          </h2>

          <p className="mt-4 leading-7">
            Our application may allow you to request or book appointments.
          </p>

          <p className="mt-4 leading-7">
            To process an appointment, we may require information such as your name,
            mobile number, email address, selected treatment/service, and preferred
            appointment date and time.
          </p>

          <p className="mt-4 leading-7">
            We may use this information to confirm your appointment, contact you regarding
            changes, and provide related medical services.
          </p>

        </section>


        {/* 5 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            5. Medical Information
          </h2>

          <p className="mt-4 leading-7">
            Medical information is sensitive information. We take reasonable
            measures to protect such information and limit access to authorized personnel
            who need it for legitimate healthcare or operational purposes.
          </p>

          <p className="mt-4 leading-7">
            Please do not submit information through the application or website that you
            do not want us to receive.
          </p>

          <p className="mt-4 leading-7">
            The information you provide may become part of your medical or healthcare records
            where required for your care and may be retained according to applicable
            professional, legal, and regulatory requirements.
          </p>

        </section>


        {/* 6 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            6. Communications
          </h2>

          <p className="mt-4 leading-7">
            We may contact you using the contact information you provide for service-related
            purposes, including:
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
            <li>Appointment confirmations</li>
            <li>Appointment reminders</li>
            <li>Appointment changes or cancellations</li>
            <li>Treatment-related communications</li>
            <li>Responses to your requests or enquiries</li>
          </ul>

          <p className="mt-4 leading-7">
            Where legally required, we will obtain appropriate consent before sending
            promotional or marketing communications.
          </p>

          <p className="mt-4 leading-7">
            You may request to stop receiving non-essential promotional communications
            at any time.
          </p>

        </section>


        {/* 7 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            7. Cookies and Similar Technologies
          </h2>

          <p className="mt-4 leading-7">
            Our website may use cookies or similar technologies to provide essential
            functionality, remember preferences, understand website usage, and improve
            the user experience.
          </p>

          <p className="mt-4 leading-7">
            You may be able to control cookies through your browser settings.
            Disabling certain cookies may affect some website functionality.
          </p>

        </section>


        {/* 8 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            8. Mobile Application Permissions
          </h2>

          <p className="mt-4 leading-7">
            Depending on the features available in the application, the app may request
            access to certain device features or information.
          </p>

          <p className="mt-4 leading-7">
            We will request permission where required by the operating system and will
            use permitted information only for the relevant functionality.
          </p>

          <p className="mt-4 leading-7">
            For example, if you choose to upload a medical report or scan, the application
            may request access to your device's photos or files for that specific purpose.
          </p>

          <p className="mt-4 leading-7">
            You can manage application permissions through your device settings.
          </p>

        </section>


        {/* 9 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            9. Data Security
          </h2>

          <p className="mt-4 leading-7">
            We use reasonable administrative, technical, and organizational safeguards
            designed to protect personal information against unauthorized access,
            disclosure, alteration, loss, misuse, or destruction.
          </p>

          <p className="mt-4 leading-7">
            However, no website, application, database, or method of transmission over
            the Internet can be guaranteed to be completely secure.
          </p>

          <p className="mt-4 leading-7">
            You should also take reasonable steps to protect your account, device,
            passwords, and other credentials.
          </p>

        </section>


        {/* 10 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            10. Data Retention
          </h2>

          <p className="mt-4 leading-7">
            We retain personal and healthcare information only for as long as reasonably
            necessary for the purposes described in this Privacy Policy, including providing
            healthcare services, maintaining appropriate records, resolving disputes,
            enforcing agreements, and complying with applicable legal, professional,
            tax, accounting, and regulatory requirements.
          </p>

          <p className="mt-4 leading-7">
            Retention periods may vary depending on the type of information and the reason
            it was collected.
          </p>

          <p className="mt-4 leading-7">
            When information is no longer required, we may securely delete, anonymize,
            or otherwise dispose of it in accordance with applicable requirements.
          </p>

        </section>


        {/* 11 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            11. Your Rights and Choices
          </h2>

          <p className="mt-4 leading-7">
            Depending on applicable law, you may have rights concerning your personal
            information, which may include:
          </p>

          <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
            <li>Requesting access to information we hold about you</li>
            <li>Requesting correction of inaccurate or incomplete information</li>
            <li>Requesting deletion of information where legally permitted</li>
            <li>Requesting restriction of certain processing</li>
            <li>Withdrawing consent where processing is based on consent</li>
            <li>Requesting information about how your data is used or shared</li>
            <li>Raising a privacy-related complaint</li>
          </ul>

          <p className="mt-4 leading-7">
            Some requests may be subject to legal, medical-record, or regulatory limitations.
          </p>

          <p className="mt-4 leading-7">
            To exercise an applicable privacy right, contact us using the details provided below.
          </p>

        </section>


        {/* 12 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            12. Children's Privacy
          </h2>

          <p className="mt-4 leading-7">
            Our Services are not specifically directed at children.
          </p>

          <p className="mt-4 leading-7">
            We do not knowingly collect personal information from children except where
            it is provided by a parent, legal guardian, or otherwise permitted or required
            for providing healthcare services.
          </p>

          <p className="mt-4 leading-7">
            If you believe that a child has provided personal information to us without
            appropriate authorization, please contact us so that we can review the situation
            and take appropriate action.
          </p>

        </section>


        {/* 13 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            13. Third-Party Services and Links
          </h2>

          <p className="mt-4 leading-7">
            Our website or application may contain links to third-party websites,
            services, payment providers, maps, communication services, or other platforms.
          </p>

          <p className="mt-4 leading-7">
            Third-party services operate under their own privacy policies and terms.
            We are not responsible for the privacy practices of third-party services
            that we do not control.
          </p>

          <p className="mt-4 leading-7">
            We encourage you to review the privacy policy of any third-party service
            before providing personal information to it.
          </p>

        </section>


        {/* 14 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            14. Payments
          </h2>

          <p className="mt-4 leading-7">
            If our Services provide online payment functionality, payment transactions
            may be processed through third-party payment service providers.
          </p>

          <p className="mt-4 leading-7">
            We may receive limited payment-related information, such as transaction
            status or payment reference information, but payment card or banking
            information may be handled directly by the relevant payment provider
            according to its own privacy policy and security practices.
          </p>

        </section>


        {/* 15 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            15. International Data Transfers
          </h2>

          <p className="mt-4 leading-7">
            Depending on the service providers and technical infrastructure used to
            operate our Services, your information may be processed or stored in
            locations outside your state, region, or country.
          </p>

          <p className="mt-4 leading-7">
            Where applicable, we will take reasonable steps to ensure that such processing
            is carried out in accordance with applicable privacy and data-protection
            requirements.
          </p>

        </section>


        {/* 16 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            16. Changes to This Privacy Policy
          </h2>

          <p className="mt-4 leading-7">
            We may update this Privacy Policy from time to time to reflect changes in
            our Services, technology, legal requirements, or privacy practices.
          </p>

          <p className="mt-4 leading-7">
            When we make changes, we may update the "Effective Date" shown at the top
            of this Privacy Policy.
          </p>

          <p className="mt-4 leading-7">
            We encourage you to review this page periodically to stay informed about
            how we protect your information.
          </p>

        </section>


        {/* 17 Contact */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            17. Contact Us
          </h2>

          <p className="mt-4 leading-7">
            If you have questions, concerns, requests, or complaints regarding this
            Privacy Policy or the handling of your personal information, please contact us:
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h3 className="text-lg font-bold text-slate-900">
              Neurocare Clinic
            </h3>

            <div className="mt-4 space-y-3 text-sm sm:text-base">

              <p>
                <span className="font-semibold text-slate-900">Email:</span>
                <a
                  href="mailto:neurocareclinic@gmail.com"
                  className="ml-1 text-brand-600 hover:text-brand-700 hover:underline"
                >
                  neurocareclinic@gmail.com
                </a>
              </p>

              <p>
                <span className="font-semibold text-slate-900">Address:</span>
                <span className="ml-1">
                  Shop No. 2 (LSC B-1), Ground Floor, Pocket 1, Sector B, Near SBI ATM, Vasant Kunj, New Delhi – 110070
                </span>
              </p>

            </div>

          </div>

          <p className="mt-4 leading-7">
            We will review privacy-related requests and respond within a reasonable period,
            subject to applicable law and the nature of the request.
          </p>

        </section>


        {/* 18 */}
        <section className="mb-10">

          <h2 className="text-2xl font-bold text-slate-900">
            18. Consent
          </h2>

          <p className="mt-4 leading-7">
            By using our website, mobile application, or appointment booking services,
            you acknowledge that you have read and understood this Privacy Policy.
          </p>

          <p className="mt-4 leading-7">
            Where applicable law requires consent for a particular use of personal
            information, we will seek that consent through an appropriate mechanism.
          </p>

        </section>


        {/* Footer Notice */}
        <section className="mt-12 rounded-2xl border border-brand-100 bg-brand-50 p-6">

          <p className="text-sm leading-6 text-blue-900">
            <span className="font-semibold">Last Updated:</span>{' '}
            August 25, 2026
          </p>

          <p className="mt-2 text-sm leading-6 text-brand-800">
            This Privacy Policy applies to the Neurocare Clinic
            website, mobile application, appointment booking services, and related Services.
          </p>

        </section>

      </main>


      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">

          <p>
            © 2026 Neurocare Clinic. All rights reserved.
          </p>

        </div>
      </footer>
    </section>
  );
}