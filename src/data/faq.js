// Single source for the FAQ section and its FAQPage structured data.
// Each answer opens with a direct, self-contained statement so search and AI
// answer engines can quote it on its own. Keep facts in sync with
// SectionLocations.vue and the JSON-LD in index.html.

export const faqs = [
  {
    q: 'Who is Dr. Syed Asif Raza Zaidi?',
    a: 'Dr. Syed Asif Raza Zaidi is a Gastroenterologist and Hepatologist in Lahore, Pakistan, with over 20 years of clinical experience. He is Associate Professor of Gastroenterology at Sheikh Zayed Hospital, Lahore, and holds MBBS, FCPS (Gastroenterology, CPSP Pakistan), MRCPS (Royal College of Physicians and Surgeons of Glasgow, UK) and MACG (Member, American College of Gastroenterology, USA). He is PMDC verified.',
  },
  {
    q: "Where is Dr. Asif Raza Zaidi's clinic in Lahore?",
    a: 'Dr. Asif Raza Zaidi sees patients at Zaidi Gastro & Liver Clinic, 2nd Basement, Room 35, Farooq Hospital, Allama Iqbal Town, Lahore.',
  },
  {
    q: 'What are the clinic timings?',
    a: 'Zaidi Gastro & Liver Clinic is open Monday to Saturday, 7:00 PM to 10:00 PM. The clinic is closed on Sunday.',
  },
  {
    q: 'How do I book an appointment with Dr. Asif Raza Zaidi?',
    a: 'Book an appointment by calling or sending a WhatsApp message to Mr. Muhammad Kamran on 030-33551115 (+92 303 3551115). During clinic hours, please contact via WhatsApp only. Online booking is also available on oladoc.com.',
  },
  {
    q: "What is Dr. Asif Raza Zaidi's consultation fee?",
    a: "Dr. Asif Raza Zaidi's consultation fee is Rs. 4,000 at Zaidi Gastro & Liver Clinic, Farooq Hospital, Lahore.",
  },
  {
    q: 'What conditions does Dr. Asif Raza Zaidi treat?',
    a: 'Dr. Asif Raza Zaidi treats digestive and liver conditions including Hepatitis A, B and C, fatty liver disease (NAFLD), GERD and acid reflux, H. pylori infection, gastric and peptic ulcers, gallbladder disease, pancreaticobiliary disease, chronic diarrhea and obesity.',
  },
  {
    q: 'Which endoscopic procedures does Dr. Asif Raza Zaidi perform?',
    a: 'Dr. Asif Raza Zaidi performs upper GI endoscopy, colonoscopy, ERCP (endoscopic retrograde cholangiopancreatography), polypectomy, band ligation and other therapeutic endoscopy procedures.',
  },
  {
    q: 'Which languages does Dr. Asif Raza Zaidi consult in?',
    a: 'Dr. Asif Raza Zaidi consults in both Urdu and English. He also publishes patient education videos in Urdu and English on his YouTube channel, @DrSyedAsifRazaZaidiOfficial.',
  },
]

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': 'https://www.drasifzaidi1.com/#faq',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}
