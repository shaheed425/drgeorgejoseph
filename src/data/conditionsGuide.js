export const CONDITION_NAV_CATEGORIES = [
  {
    id: 'sports-injuries',
    label: 'Sports Injuries',
    groups: [
      {
        title: 'Shoulder',
        items: [
          { label: 'Shoulder Dislocation', slug: 'shoulder-dislocation' },
          { label: 'Rotator Cuff Tear', slug: 'rotator-cuff-tear' },
          { label: 'Frozen Shoulder', slug: 'frozen-shoulder' },
          { label: 'SLAP Tear & Labral Injury', slug: 'slap-tear' },
        ],
      },
      {
        title: 'Knee',
        items: [
          { label: 'ACL Tear & Reconstruction', slug: 'acl-tear' },
          { label: 'Meniscus Tear', slug: 'meniscus-tear' },
          { label: 'Patellar Dislocation (MPFL)', slug: 'patellar-dislocation' },
          { label: 'Cartilage Restoration', slug: 'cartilage-restoration' },
        ],
      },
      {
        title: 'Hip, Wrist & Ankle',
        items: [
          { label: 'Hip Labral Tear & FAI', slug: 'hip-labral-tear' },
          { label: 'Wrist TFCC Injury', slug: 'wrist-tfcc-injury' },
          { label: 'Ankle Instability & Sprain', slug: 'ankle-instability' },
        ],
      },
    ],
  },
  {
    id: 'joint-replacement',
    label: 'Joint Replacement',
    groups: [
      {
        title: 'Knee & Hip Arthroplasty',
        items: [
          { label: 'Total Knee Replacement', slug: 'total-knee-replacement' },
          { label: 'Partial Knee Replacement', slug: 'partial-knee-replacement' },
          { label: 'Total Hip Replacement', slug: 'total-hip-replacement' },
          { label: 'Avascular Necrosis (AVN) of Hip', slug: 'avn-hip' },
        ],
      },
      {
        title: 'Shoulder & Joint Preservation',
        items: [
          { label: 'Reverse Shoulder Arthroplasty', slug: 'reverse-shoulder-arthroplasty' },
          { label: 'Joint Preservation & Osteotomy', slug: 'joint-preservation' },
        ],
      },
    ],
  },
  {
    id: 'other-conditions',
    label: 'Other Conditions',
    groups: [
      {
        title: 'Elbow, Wrist & Foot',
        items: [
          { label: 'Tennis Elbow', slug: 'tennis-elbow' },
          { label: 'Carpal Tunnel Syndrome', slug: 'carpal-tunnel-syndrome' },
          { label: 'Plantar Fasciitis (Heel Pain)', slug: 'plantar-fasciitis' },
        ],
      },
      {
        title: 'Trauma & Orthobiologics',
        items: [
          { label: 'Complex Fractures & Trauma', slug: 'orthopaedic-trauma-fractures' },
          { label: 'PRP & Orthobiologic Therapy', slug: 'prp-orthobiologic-therapy' },
        ],
      },
    ],
  },
  {
    id: 'the-doctor',
    label: 'The Doctor',
    groups: [
      {
        title: 'Dr. George Joseph',
        items: [
          { label: 'Profile & Credentials', to: '/about' },
          { label: 'Research & Publications', to: '/research' },
          { label: 'Clinical Gallery', to: '/gallery' },
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    groups: [
      {
        title: 'Patient Education',
        items: [
          { label: 'All Orthopaedic Specialties', to: '/services' },
          { label: 'Patient Education Blog', to: '/blog' },
        ],
      },
    ],
  },
  {
    id: 'appointments',
    label: 'Appointments',
    to: '/contact#consultation',
  },
];

export const CONDITIONS_DETAIL_MAP = {
  'shoulder-dislocation': {
    slug: 'shoulder-dislocation',
    title: 'Shoulder Dislocation',
    category: 'Sports Injuries',
    serviceSlug: 'shoulder-arthroscopy',
    subtitle:
      'Understanding acute and recurrent shoulder instability, Bankart lesions, and arthroscopic stabilization.',
    images: [
      {
        src: '/conditions/xray-shoulder-normal.webp',
        caption: 'Normal Shoulder X-Ray',
      },
      {
        src: '/conditions/xray-shoulder-dislocated.webp',
        caption: 'Dislocated Shoulder X-Ray',
      },
    ],
    sections: [
      {
        heading: 'What is a dislocated shoulder?',
        body: 'This means your shoulder has come out of joint. This can be very painful and sometimes can put pressure on the nerves and blood vessels of the arm. The shoulder is a ball-and-socket joint; because the shoulder socket (glenoid) is relatively shallow to allow wide mobility, it is the most commonly dislocated major joint in the body.',
      },
      {
        heading: 'Why do recurrent dislocations happen?',
        body: 'When the shoulder dislocates, the rim of cartilage (labrum) and ligaments at the front of the socket are often torn away—known as a Bankart lesion. In repeated dislocations, bone loss can also occur on the glenoid rim or the back of the humeral head (Hill-Sachs lesion), making the joint prone to slipping out during everyday movements or sport.',
      },
      {
        heading: 'Diagnosis & Arthroscopic Treatment',
        body: 'After safe joint reduction, X-rays and an MRI or 3D CT scan evaluate labral tears and bone loss. Minimally invasive arthroscopic Bankart repair re-attaches the torn labrum using suture anchors. When significant glenoid bone loss is present, an Arthroscopic Latarjet procedure restores bony stability and lets athletes return safely to overhead and contact sports.',
      },
    ],
    highlights: [
      'Keyhole Bankart Repair & Capsular Shift',
      'Arthroscopic Latarjet for Bone Loss',
      'Structured Sling & Rehab Return-to-Sport Protocol',
    ],
  },
  'rotator-cuff-tear': {
    slug: 'rotator-cuff-tear',
    title: 'Rotator Cuff Tear',
    category: 'Sports Injuries',
    serviceSlug: 'shoulder-arthroscopy',
    subtitle:
      'Evaluation and minimally invasive double-row repair for partial and full-thickness shoulder tendon tears.',
    images: [
      {
        src: '/conditions/ref/rc-normal-mri.webp',
        caption: 'Normal Rotator Cuff MRI',
      },
      {
        src: '/conditions/ref/rc-tear-mri.webp',
        caption: 'Rotator Cuff Tear MRI',
      },
    ],
    sections: [
      {
        heading: 'What is a rotator cuff tear?',
        body: 'The rotator cuff is a group of four tendons that surround the shoulder joint, keeping the humeral head centered in the socket while lifting and rotating the arm. A tear occurs when one or more of these tendons detaches partially or completely from the bone due to an acute fall, heavy lifting, or age-related wear.',
      },
      {
        heading: 'Common Symptoms',
        body: 'Patients typically notice deep aching pain along the outer arm, night pain when lying on the affected side, and weakness or clicking when reaching overhead or behind the back.',
      },
      {
        heading: 'Treatment Options',
        body: 'Small partial tears may respond well to targeted physiotherapy, activity modification, or ultrasound-guided biologic therapy. Full-thickness or persistent symptomatic tears are repaired through tiny keyhole incisions using arthroscopic double-row suture-bridge fixation to restore tendon strength and pain-free motion.',
      },
    ],
    highlights: [
      'Arthroscopic Double-Row Suture-Bridge Repair',
      'Early Guided Passive Range of Motion',
      'Biceps Tenodesis When Indicated',
    ],
  },
  'frozen-shoulder': {
    slug: 'frozen-shoulder',
    title: 'Frozen Shoulder (Adhesive Capsulitis)',
    category: 'Sports Injuries',
    serviceSlug: 'shoulder-arthroscopy',
    subtitle:
      'Stepwise non-operative hydrodistension and arthroscopic capsular release for stiff, painful shoulders.',
    images: [
      {
        src: '/services/shoulder-arthroscopy.webp',
        caption: 'Shoulder Joint Mobility Assessment',
      },
      {
        src: '/blog-shoulder.webp',
        caption: 'Shoulder Capsule & Tendon Care',
      },
    ],
    sections: [
      {
        heading: 'What is frozen shoulder?',
        body: 'Adhesive capsulitis causes the connective tissue capsule surrounding the shoulder joint to thicken, tighten, and become inflamed. This leads to progressive pain and marked restriction in both active and passive shoulder movement.',
      },
      {
        heading: 'Stages & Who Is Affected',
        body: 'It commonly progresses through freezing (painful), frozen (stiff), and thawing phases, and is seen more frequently in individuals with diabetes, thyroid disorders, or following prolonged shoulder immobilization.',
      },
      {
        heading: 'Treatment & Recovery',
        body: 'Over 90% of patients improve without surgery using ultrasound-guided intra-articular injections, hydrodistension, and dedicated stretching. For resistant stiffness, arthroscopic 360-degree capsular release immediately restores full range of motion.',
      },
    ],
    highlights: [
      'Ultrasound-Guided Hydrodistension & Pain Relief',
      'Structured Home & Clinic Stretching',
      'Keyhole Capsular Release for Stubborn Cases',
    ],
  },
  'slap-tear': {
    slug: 'slap-tear',
    title: 'SLAP Tear & Labral Injury',
    category: 'Sports Injuries',
    serviceSlug: 'shoulder-arthroscopy',
    subtitle:
      'Precision arthroscopic management of superior labral tears in throwing athletes and active adults.',
    images: [
      {
        src: '/hero-shoulder-bg.webp',
        caption: 'Shoulder Glenohumeral & Labral Anatomy',
      },
      {
        src: '/services-page/shoulder-arthroscopy.webp',
        caption: 'Arthroscopic Labral Assessment',
      },
    ],
    sections: [
      {
        heading: 'What is a SLAP tear?',
        body: 'SLAP stands for Superior Labrum Anterior to Posterior—an injury to the top rim of cartilage where the biceps tendon attaches to the shoulder socket. It frequently affects overhead athletes such as cricketers, swimmers, and badminton players, or occurs after a fall onto an outstretched hand.',
      },
      {
        heading: 'Symptoms & Diagnosis',
        body: 'Patients report catching, popping, or deep shoulder pain during throwing or overhead lifting. An MRI arthrogram and focused clinical examination help confirm the tear pattern.',
      },
      {
        heading: 'Treatment Approach',
        body: 'Initial treatment focuses on scapular stabilization and rotator cuff strengthening. Persistent mechanical pain is treated with keyhole arthroscopic SLAP repair or biceps tenodesis tailored to age and sporting demands.',
      },
    ],
    highlights: [
      'Sports-Specific Overhead Athlete Rehab',
      'Keyhole Labral Repair or Biceps Tenodesis',
      'Objective Return-to-Throw Clearance',
    ],
  },
  'acl-tear': {
    slug: 'acl-tear',
    title: 'ACL Tear & Reconstruction',
    category: 'Sports Injuries',
    serviceSlug: 'knee-arthroscopy',
    subtitle:
      'Anatomic single-bundle & remnant-preserving ACL reconstruction for stable, confident return to sport.',
    images: [
      {
        src: '/conditions/ref/acl-tear.webp',
        caption: 'ACL Tear Anatomy',
      },
      {
        src: '/conditions/ref/acl-translation.webp',
        caption: 'Anterior Tibial Translation in ACL Tear',
      },
    ],
    sections: [
      {
        heading: 'What is an ACL tear?',
        body: 'The Anterior Cruciate Ligament (ACL) is a central stabilizing ligament inside the knee that prevents the shinbone from sliding forward and rotating abnormally during pivoting, cutting, or landing.',
      },
      {
        heading: 'Signs of an ACL Injury',
        body: 'Athletes often feel or hear a sudden "pop" during a twist or awkward landing, followed by rapid knee swelling within hours and a sensation of the knee "giving way" when changing direction.',
      },
      {
        heading: 'Anatomic Arthroscopic Reconstruction',
        body: 'When instability persists or return to pivoting sport is desired, keyhole anatomic ACL reconstruction replaces the torn ligament using a strong autograft (hamstring, quadriceps, or bone-patellar tendon-bone) placed at the native footprints, followed by criterion-based rehabilitation.',
      },
    ],
    highlights: [
      'Anatomic & Remnant-Preserving Reconstruction',
      'Revision ACL & Multi-Ligament Expertise',
      'Criterion-Based Return-to-Play Testing',
    ],
  },
  'meniscus-tear': {
    slug: 'meniscus-tear',
    title: 'Meniscus Tear',
    category: 'Sports Injuries',
    serviceSlug: 'knee-arthroscopy',
    subtitle:
      'Meniscus-preserving all-inside and inside-out arthroscopic repair to protect long-term knee cartilage.',
    images: [
      {
        src: '/conditions/ref/meniscus-normal.webp',
        caption: 'Normal Meniscus',
      },
      {
        src: '/conditions/ref/meniscus-tear.webp',
        caption: 'Arthroscopic Meniscus Tear View',
      },
    ],
    sections: [
      {
        heading: 'What is a meniscus tear?',
        body: 'Each knee has two C-shaped shock-absorbing cartilage cushions called the medial and lateral menisci. Twisting on a bent knee or age-related degeneration can cause radial, bucket-handle, or root tears.',
      },
      {
        heading: 'Why Meniscus Repair Matters',
        body: 'Preserving the meniscus protects the underlying joint cartilage and dramatically lowers the long-term risk of premature osteoarthritis compared to removing the torn tissue.',
      },
      {
        heading: 'Keyhole Repair Techniques',
        body: 'Using high-definition arthroscopy, repairable tears—including meniscus root tears and bucket-handle tears—are sutured with all-inside or inside-out techniques so the tissue can heal naturally.',
      },
    ],
    highlights: [
      'Meniscus Preservation Over Meniscectomy',
      'Root Tear & Bucket-Handle Repair',
      'Early Protected Mobilization',
    ],
  },
  'patellar-dislocation': {
    slug: 'patellar-dislocation',
    title: 'Patellar Dislocation (MPFL)',
    category: 'Sports Injuries',
    serviceSlug: 'knee-arthroscopy',
    subtitle:
      'Stabilizing recurrent kneecap dislocations with anatomic MPFL reconstruction and realignment.',
    images: [
      {
        src: '/conditions/ref/mpfl-anatomy.webp',
        caption: 'MPFL & Patellar Stability Anatomy',
      },
      {
        src: '/conditions/ref/mpfl-mri.webp',
        caption: 'MPFL Evaluation on Knee MRI',
      },
    ],
    sections: [
      {
        heading: 'What is patellar instability?',
        body: 'Patellar dislocation occurs when the kneecap (patella) slips out of its groove at the front of the femur, almost always tearing the Medial Patellofemoral Ligament (MPFL) that tethers it in place.',
      },
      {
        heading: 'Diagnosis & Treatment',
        body: 'Imaging checks for cartilage bruising, loose fragments, and bony alignment. While first-time dislocations without loose bodies are often managed with bracing and quadriceps rehab, recurrent instability is reliably corrected with anatomic MPFL reconstruction.',
      },
    ],
    highlights: [
      'Anatomic MPFL Reconstruction',
      'Evaluation of Trochlear & Alignment Factors',
      'Safe Return to Running & Sport',
    ],
  },
  'cartilage-restoration': {
    slug: 'cartilage-restoration',
    title: 'Cartilage Restoration',
    category: 'Sports Injuries',
    serviceSlug: 'knee-arthroscopy',
    subtitle:
      'Biological cartilage repair techniques including microfracture, OATS, and autologous grafting.',
    images: [
      {
        src: '/conditions/ref/cartilage-lesion.webp',
        caption: 'Focal Cartilage Lesion Assessment',
      },
      {
        src: '/services-page/knee-arthroscopy.webp',
        caption: 'Arthroscopic Cartilage Restoration',
      },
    ],
    sections: [
      {
        heading: 'Protecting Focal Cartilage Defects',
        body: 'Localized damage to the smooth articular cartilage surface of the knee can cause catching, swelling, and pain in young active adults. Early biological restoration helps fill the defect and delay degenerative arthritis.',
      },
      {
        heading: 'Treatment Modalities',
        body: 'Depending on defect size and location, options include marrow-stimulation microfracture, osteochondral autograft transfer (OATS), and biological scaffold-assisted cartilage regeneration.',
      },
    ],
    highlights: [
      'OATS & Biological Cartilage Repair',
      'Joint Preservation in Active Adults',
      'Combined Alignment Assessment',
    ],
  },
  'hip-labral-tear': {
    slug: 'hip-labral-tear',
    title: 'Hip Labral Tear & FAI',
    category: 'Sports Injuries',
    serviceSlug: 'hip-and-ankle-arthroscopy',
    subtitle:
      'Minimally invasive hip arthroscopy for femoroacetabular impingement (FAI) and labral tears.',
    images: [
      {
        src: '/conditions/ref/hip-labral.webp',
        caption: 'Hip Labral Tear & Avulsion',
      },
      {
        src: '/conditions/ref/hip-csign.webp',
        caption: 'C-Sign in Hip Impingement (FAI)',
      },
    ],
    sections: [
      {
        heading: 'What is FAI & a hip labral tear?',
        body: 'Femoroacetabular Impingement (FAI) occurs when extra bone growth on the femoral head (Cam) or hip socket rim (Pincer) pinches the hip labrum during deep flexion or rotation, leading to labral tearing and deep groin pain.',
      },
      {
        heading: 'Hip Arthroscopy',
        body: 'Through small keyhole portals, hip arthroscopy reshapes the bony impingement and repairs the torn labrum, relieving mechanical pain and helping preserve the native hip joint.',
      },
    ],
    highlights: [
      'Arthroscopic Labral Repair',
      'Cam & Pincer Bone Reshaping',
      '3D CT & MRI Arthrogram Planning',
    ],
  },
  'wrist-tfcc-injury': {
    slug: 'wrist-tfcc-injury',
    title: 'Wrist TFCC Injury',
    category: 'Sports Injuries',
    serviceSlug: 'hip-and-ankle-arthroscopy',
    subtitle:
      'Keyhole wrist arthroscopy for Triangular Fibrocartilage Complex (TFCC) tears and ulnar wrist pain.',
    images: [
      {
        src: '/conditions/ref/tfcc-anatomy.webp',
        caption: 'Wrist TFCC Anatomy',
      },
      {
        src: '/conditions/ref/tfcc-injury.webp',
        caption: 'TFCC Tear & Ulnar Wrist Pain',
      },
    ],
    sections: [
      {
        heading: 'What is a TFCC tear?',
        body: 'The Triangular Fibrocartilage Complex (TFCC) stabilizes the small-finger side of the wrist and cushions the ulna bone. Falls onto an outstretched hand or repetitive twisting in racquet sports can tear this structure, causing clicking and pain when turning a doorknob or gripping.',
      },
      {
        heading: 'Wrist Arthroscopy Treatment',
        body: 'When splinting and physiotherapy do not resolve symptoms, wrist arthroscopy allows direct visualization of the tear for precise debridement or peripheral TFCC repair with minimal scarring.',
      },
    ],
    highlights: [
      'High-Precision Keyhole Wrist Arthroscopy',
      'TFCC Repair & Debridement',
      'Guided Hand & Grip Rehabilitation',
    ],
  },
  'ankle-instability': {
    slug: 'ankle-instability',
    title: 'Ankle Instability & Sprain',
    category: 'Sports Injuries',
    serviceSlug: 'hip-and-ankle-arthroscopy',
    subtitle:
      'Arthroscopic impingement treatment, osteochondral lesion care, and lateral ligament stabilization.',
    images: [
      {
        src: '/services-page/sports-injuries.webp',
        caption: 'Ankle & Lower Limb Assessment',
      },
      {
        src: '/services/hip-and-ankle-arthroscopy.webp',
        caption: 'Keyhole Ankle Arthroscopy',
      },
    ],
    sections: [
      {
        heading: 'Chronic Ankle Instability & Impingement',
        body: 'Repeated ankle sprains can stretch the outer ligaments, leaving the ankle prone to rolling on uneven ground. Scar tissue or bone spurs can also pinch at the front or back of the ankle during running and jumping.',
      },
      {
        heading: 'Treatment Options',
        body: 'Structured proprioceptive physiotherapy restores stability in most cases. Persistent mechanical pain or instability is addressed via ankle arthroscopy and anatomic ligament repair.',
      },
    ],
    highlights: [
      'Anterior & Posterior Ankle Arthroscopy',
      'Osteochondral Talus Lesion Care',
      'Anatomic Ligament Reconstruction',
    ],
  },
  'total-knee-replacement': {
    slug: 'total-knee-replacement',
    title: 'Total Knee Replacement',
    category: 'Joint Replacement',
    serviceSlug: 'joint-replacement',
    subtitle:
      'Minimally invasive subvastus Total Knee Arthroplasty for severe osteoarthritis and pain-free mobility.',
    images: [
      {
        src: '/conditions/xray-knee-arthritis.webp',
        caption: 'Severe Knee Osteoarthritis X-Ray',
      },
      {
        src: '/conditions/xray-knee-tkr.webp',
        caption: 'Total Knee Replacement X-Ray',
      },
    ],
    sections: [
      {
        heading: 'When is Total Knee Replacement recommended?',
        body: 'When advanced osteoarthritis wears away the smooth joint cartilage—causing bone-on-bone pain, stiffness, bow-leg deformity, and difficulty walking or climbing stairs despite medications and physiotherapy—Total Knee Replacement (TKR) reliably restores comfortable movement.',
      },
      {
        heading: 'Muscle-Sparing Subvastus Technique',
        body: 'We use modern muscle-sparing approaches and high-longevity implants designed for natural knee kinematics, minimal blood loss, and rapid recovery—encouraging assisted walking within 24 hours of surgery.',
      },
    ],
    highlights: [
      'Minimally Invasive Muscle-Sparing Technique',
      'Walking Within 24 Hours Post-Surgery',
      'High-Longevity Prostheses (20+ Year Track Record)',
    ],
  },
  'partial-knee-replacement': {
    slug: 'partial-knee-replacement',
    title: 'Partial (Unicondylar) Knee Replacement',
    category: 'Joint Replacement',
    serviceSlug: 'joint-replacement',
    subtitle:
      'Resurfacing only the damaged compartment of the knee while preserving healthy ligaments and bone.',
    images: [
      {
        src: '/conditions/ref/uni-knee-pre.webp',
        caption: 'Unicompartmental Knee Arthritis (Pre-Op)',
      },
      {
        src: '/conditions/ref/uni-knee-post.webp',
        caption: 'Partial (Unicondylar) Knee Replacement (Post-Op)',
      },
    ],
    sections: [
      {
        heading: 'What is Partial Knee Replacement?',
        body: 'When knee arthritis is confined strictly to a single compartment (most often the inner medial side) and the cruciate ligaments remain intact, Unicondylar Knee Replacement resurfaces only the worn area—leaving healthy bone, cartilage, and ligaments untouched.',
      },
      {
        heading: 'Key Advantages',
        body: 'Patients benefit from a smaller incision, faster rehabilitation, less postoperative pain, and a knee that feels closer to normal during daily movement.',
      },
    ],
    highlights: [
      'Preserves Healthy Ligaments & Bone',
      'Smaller Incision & Faster Recovery',
      'Natural Knee Feel & Flexion',
    ],
  },
  'total-hip-replacement': {
    slug: 'total-hip-replacement',
    title: 'Total Hip Replacement',
    category: 'Joint Replacement',
    serviceSlug: 'joint-replacement',
    subtitle:
      'Modern ceramic-bearing Total Hip Arthroplasty restoring smooth, pain-free hip motion.',
    images: [
      {
        src: '/conditions/ref/thr-postop.webp',
        caption: 'Total Hip Replacement Post-Op X-Ray',
      },
      {
        src: '/services-page/joint-replacement.webp',
        caption: 'Modern Joint Implant Prosthesis',
      },
    ],
    sections: [
      {
        heading: 'What is Total Hip Replacement?',
        body: 'Total Hip Replacement replaces the worn ball-and-socket surfaces of the hip joint with durable ceramic and titanium-alloy components, eliminating deep groin pain and stiffness caused by arthritis or femoral head collapse.',
      },
      {
        heading: 'Rapid Recovery & Longevity',
        body: 'With modern multimodal pain control and early mobilization, most patients walk with support the day after surgery and return smoothly to independent daily living.',
      },
    ],
    highlights: [
      'Ceramic & Highly Cross-Linked Bearings',
      'Accurate Leg-Length & Biomechanical Restoration',
      'Early Postoperative Mobilization',
    ],
  },
  'avn-hip': {
    slug: 'avn-hip',
    title: 'Avascular Necrosis (AVN) of Hip',
    category: 'Joint Replacement',
    serviceSlug: 'joint-replacement',
    subtitle:
      'Stage-based joint preservation and hip replacement for femoral head osteonecrosis.',
    images: [
      {
        src: '/conditions/ref/avn-preop.webp',
        caption: 'Hip Avascular Necrosis (Pre-Op)',
      },
      {
        src: '/conditions/ref/avn-postop.webp',
        caption: 'Hip Reconstruction (Post-Op)',
      },
    ],
    sections: [
      {
        heading: 'What is Avascular Necrosis (AVN)?',
        body: 'AVN occurs when blood supply to the ball of the hip joint (femoral head) is disrupted, causing bone weakening and eventual collapse if untreated. Early MRI diagnosis is critical.',
      },
      {
        heading: 'Stage-Specific Treatment',
        body: 'Early pre-collapse stages may be treated with core decompression and biological augmentation to preserve the natural hip. Once collapse occurs, Total Hip Replacement provides lasting pain relief.',
      },
    ],
    highlights: [
      'Early MRI Staging & Core Decompression',
      'Biologic Bone Preservation When Eligible',
      'Durable Total Hip Arthroplasty for Advanced Stages',
    ],
  },
  'reverse-shoulder-arthroplasty': {
    slug: 'reverse-shoulder-arthroplasty',
    title: 'Reverse Shoulder Arthroplasty',
    category: 'Joint Replacement',
    serviceSlug: 'joint-replacement',
    subtitle:
      'Restoring overhead arm elevation in rotator cuff tear arthropathy and complex shoulder arthritis.',
    images: [
      {
        src: '/conditions/ref/rsa-mri.webp',
        caption: 'Cuff Tear Arthropathy MRI',
      },
      {
        src: '/conditions/ref/rsa-correction.webp',
        caption: 'Reverse Shoulder Arthroplasty Mechanics',
      },
    ],
    sections: [
      {
        heading: 'How Reverse Shoulder Replacement Works',
        body: 'In patients with severe shoulder arthritis combined with an irreparable rotator cuff tear, standard shoulder replacement cannot restore lifting power. Reverse Shoulder Arthroplasty switches the ball-and-socket geometry so the deltoid muscle can power smooth, pain-free arm elevation.',
      },
    ],
    highlights: [
      'Ideal for Cuff Tear Arthropathy & Complex Fractures',
      'Restores Functional Overhead Reach',
      'Structured Post-Operative Rehab',
    ],
  },
  'joint-preservation': {
    slug: 'joint-preservation',
    title: 'Joint Preservation & Osteotomy',
    category: 'Joint Replacement',
    serviceSlug: 'joint-replacement',
    subtitle:
      'Realignment osteotomies and biologic therapies to delay or avoid joint replacement in younger patients.',
    images: [
      {
        src: '/conditions/ref/hto-preop.webp',
        caption: 'Varus Alignment (Pre-Op HTO)',
      },
      {
        src: '/conditions/ref/hto-postop.webp',
        caption: 'Realigned Weight-Bearing Axis (Post-Op HTO)',
      },
    ],
    sections: [
      {
        heading: 'Delaying Replacement in Active Adults',
        body: 'For younger or physically active patients with bow-legged or knock-kneed alignment and early single-compartment wear, High Tibial Osteotomy (HTO) shifts load onto the healthy side of the knee—relieving pain while keeping the natural joint.',
      },
    ],
    highlights: [
      'High Tibial Osteotomy (HTO)',
      'Combined Meniscus & Cartilage Preservation',
      'Tailored for Active Younger Patients',
    ],
  },
  'tennis-elbow': {
    slug: 'tennis-elbow',
    title: 'Tennis Elbow (Lateral Epicondylitis)',
    category: 'Other Conditions',
    serviceSlug: 'other-orthopaedic-services',
    subtitle:
      'Conservative rehab, ultrasound-guided PRP, and minimally invasive release for outer elbow pain.',
    images: [
      {
        src: '/conditions/tennis-elbow.webp',
        caption: 'Lateral Epicondylitis (Tennis Elbow) Anatomy',
      },
      {
        src: '/conditions/ref/tennis-elbow-ref.webp',
        caption: 'Outer Elbow Pain Presentation',
      },
    ],
    sections: [
      {
        heading: 'What is Tennis Elbow?',
        body: 'Lateral epicondylitis is an overuse tendinopathy of the forearm extensor tendons where they attach to the outer bony bump of the elbow, causing pain with gripping, lifting, or typing.',
      },
      {
        heading: 'Stepwise Care',
        body: 'Most patients recover with eccentric loading physiotherapy, counterforce bracing, and ultrasound-guided Platelet-Rich Plasma (PRP) therapy. Stubborn chronic cases respond well to minimally invasive tendon release.',
      },
    ],
    highlights: [
      'Eccentric Physiotherapy & Bracing',
      'Ultrasound-Guided PRP Option',
      'Keyhole / Mini-Open Release for Refractory Cases',
    ],
  },
  'carpal-tunnel-syndrome': {
    slug: 'carpal-tunnel-syndrome',
    title: 'Carpal Tunnel Syndrome',
    category: 'Other Conditions',
    serviceSlug: 'other-orthopaedic-services',
    subtitle:
      'Relief from median nerve compression causing hand numbness, tingling, and night pain.',
    images: [
      {
        src: '/conditions/carpal-tunnel.webp',
        caption: 'Carpal Tunnel & Median Nerve Compression',
      },
      {
        src: '/services-page/wrist-and-hip-arthroscopy.webp',
        caption: 'Precision Wrist & Hand Care',
      },
    ],
    sections: [
      {
        heading: 'What is Carpal Tunnel Syndrome?',
        body: 'Compression of the median nerve as it passes through the narrow carpal tunnel at the wrist leads to tingling, numbness, or burning in the thumb, index, and middle fingers—often waking patients at night.',
      },
      {
        heading: 'Treatment',
        body: 'Early symptoms improve with night wrist splinting and nerve-gliding exercises. Moderate to severe compression is permanently relieved with a quick outpatient carpal tunnel release.',
      },
    ],
    highlights: [
      'Nerve Conduction & Clinical Evaluation',
      'Night Splinting for Early Relief',
      'Day-Care Carpal Tunnel Release',
    ],
  },
  'plantar-fasciitis': {
    slug: 'plantar-fasciitis',
    title: 'Plantar Fasciitis (Heel Pain)',
    category: 'Other Conditions',
    serviceSlug: 'orthobiologic-injections',
    subtitle:
      'Evidence-based stretching, orthotic support, and ultrasound-guided biologics for stubborn heel pain.',
    images: [
      {
        src: '/services/orthobiologic-injections.webp',
        caption: 'Ultrasound-Guided Targeted Therapy',
      },
      {
        src: '/services-page/sports-injuries.webp',
        caption: 'Lower Limb Biomechanical Care',
      },
    ],
    sections: [
      {
        heading: 'Why does my heel hurt first thing in the morning?',
        body: 'Plantar fasciitis is irritation and micro-tearing of the thick band of tissue supporting the arch of the foot, typically causing sharp heel pain with the first steps out of bed.',
      },
      {
        heading: 'Effective Non-Surgical Relief',
        body: 'Targeted calf and plantar fascia stretching, cushioned heel inserts, and ultrasound-guided PRP injections in chronic cases resolve over 95% of cases without surgery.',
      },
    ],
    highlights: [
      'Targeted Stretching & Orthotic Guidance',
      'Ultrasound-Guided PRP for Chronic Cases',
      'Non-Surgical Recovery',
    ],
  },
  'orthopaedic-trauma-fractures': {
    slug: 'orthopaedic-trauma-fractures',
    title: 'Complex Fractures & Trauma',
    category: 'Other Conditions',
    serviceSlug: 'orthopaedic-trauma',
    subtitle:
      'AO-principle biological fixation for peri-articular fractures, long-bone trauma, and non-unions.',
    images: [
      {
        src: '/services/orthopaedic-trauma.webp',
        caption: 'Modern Fracture Fixation',
      },
      {
        src: '/conditions/xray-shoulder-normal.webp',
        caption: 'Radiographic Alignment Assessment',
      },
    ],
    sections: [
      {
        heading: 'Biological Fracture Care',
        body: 'Fractures around joints (distal radius, tibial plateau, ankle, shoulder) require exact anatomical reduction to prevent stiffness and arthritis, while preserving soft-tissue blood supply.',
      },
      {
        heading: 'Modern Fixation Techniques',
        body: 'Using minimally invasive plating (MIPPO) and intramedullary nailing, stable fixation allows early pain-free joint motion while bone healing progresses.',
      },
    ],
    highlights: [
      'Minimally Invasive Plate Osteosynthesis (MIPPO)',
      'Intra-Articular Fracture Reconstruction',
      'Non-Union & Periprosthetic Fracture Care',
    ],
  },
  'prp-orthobiologic-therapy': {
    slug: 'prp-orthobiologic-therapy',
    title: 'PRP & Orthobiologic Therapy',
    category: 'Other Conditions',
    serviceSlug: 'orthobiologic-injections',
    subtitle:
      'Ultrasound-guided Platelet-Rich Plasma (PRP) and Viscosupplementation for tendon and early joint wear.',
    images: [
      {
        src: '/services/orthobiologic-injections.webp',
        caption: 'Ultrasound-Guided Biologic Injection',
      },
      {
        src: '/blog-prp.webp',
        caption: 'PRP & Regenerative Care',
      },
    ],
    sections: [
      {
        heading: 'What is Orthobiologic Therapy?',
        body: 'Orthobiologics harness your body’s natural healing growth factors—such as concentrated Platelet-Rich Plasma (PRP)—along with high-molecular-weight hyaluronic acid to reduce chronic inflammation and support tissue recovery.',
      },
      {
        heading: 'Why Ultrasound Guidance Matters',
        body: 'Real-time musculoskeletal ultrasound ensures exact needle placement into the target tendon or joint space for maximum safety and effectiveness.',
      },
    ],
    highlights: [
      '100% Ultrasound-Guided Precision',
      'Autologous PRP & Viscosupplementation',
      'Ideal for Tendinopathies & Early Osteoarthritis',
    ],
  },
};

const slugToGroupMap = {};
CONDITION_NAV_CATEGORIES.forEach((cat) => {
  if (!cat.groups) return;
  cat.groups.forEach((grp) => {
    grp.items.forEach((it) => {
      if (it.slug) slugToGroupMap[it.slug] = grp.title;
    });
  });
});

export const getDefaultConditionGuidesList = () =>
  Object.values(CONDITIONS_DETAIL_MAP).map((item) => ({
    ...item,
    group: slugToGroupMap[item.slug] || 'General',
  }));

const STATIC_TAIL_CATEGORIES = CONDITION_NAV_CATEGORIES.filter((c) =>
  ['the-doctor', 'resources', 'appointments'].includes(c.id)
);

export const getDefaultTopNavMenus = (dynamicGuides) => {
  if (!Array.isArray(dynamicGuides) || dynamicGuides.length === 0) {
    return CONDITION_NAV_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.label,
      ...(cat.to ? { to: cat.to } : {}),
      ...(cat.groups
        ? {
            groups: cat.groups.map((grp) => ({
              title: grp.title,
              items: grp.items.map((it) => ({ ...it })),
            })),
          }
        : {}),
    }));
  }

  const categoryOrder = ['Sports Injuries', 'Joint Replacement', 'Other Conditions'];
  const categoryMap = new Map();

  dynamicGuides.forEach((raw) => {
    if (!raw || !raw.slug || !raw.title) return;
    const category = (raw.category || 'Other Conditions').trim();
    const group = (raw.group || 'General').trim();
    if (!categoryMap.has(category)) categoryMap.set(category, new Map());
    const groupsMap = categoryMap.get(category);
    if (!groupsMap.has(group)) groupsMap.set(group, []);
    groupsMap.get(group).push({
      label: raw.navLabel || raw.title,
      slug: raw.slug,
      ...(raw.serviceSlug ? { serviceSlug: raw.serviceSlug } : {}),
    });
  });

  const sortedCategoryNames = [
    ...categoryOrder.filter((name) => categoryMap.has(name)),
    ...[...categoryMap.keys()].filter((name) => !categoryOrder.includes(name)),
  ];

  const dynamicCategories = sortedCategoryNames.map((catName) => ({
    id: catName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    label: catName,
    groups: [...categoryMap.get(catName).entries()].map(([grpTitle, items]) => ({
      title: grpTitle,
      items,
    })),
  }));

  return [
    ...dynamicCategories,
    ...STATIC_TAIL_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.label,
      ...(cat.to ? { to: cat.to } : {}),
      ...(cat.groups
        ? {
            groups: cat.groups.map((grp) => ({
              title: grp.title,
              items: grp.items.map((it) => ({ ...it })),
            })),
          }
        : {}),
    })),
  ];
};

export const buildConditionNavAndMap = (dynamicGuides, customTopNavMenus) => {
  const detailMap = {};

  if (!Array.isArray(dynamicGuides) || dynamicGuides.length === 0) {
    Object.assign(detailMap, CONDITIONS_DETAIL_MAP);
  } else {
    dynamicGuides.forEach((raw) => {
      if (!raw || !raw.slug || !raw.title) return;
      const category = (raw.category || 'Other Conditions').trim();
      const group = (raw.group || 'General').trim();
      detailMap[raw.slug] = {
        slug: raw.slug,
        title: raw.title,
        category,
        group,
        serviceSlug: raw.serviceSlug || '',
        subtitle: raw.subtitle || '',
        images: Array.isArray(raw.images) ? raw.images.filter((im) => im && im.src) : [],
        sections: Array.isArray(raw.sections) ? raw.sections.filter((s) => s && (s.heading || s.body)) : [],
        highlights: Array.isArray(raw.highlights) ? raw.highlights.filter(Boolean) : [],
      };
    });
  }

  if (Array.isArray(customTopNavMenus) && customTopNavMenus.length > 0) {
    const normalizedCategories = customTopNavMenus
      .filter((cat) => cat && cat.label)
      .map((cat) => {
        const groups = Array.isArray(cat.groups)
          ? cat.groups
              .filter((g) => g && g.title)
              .map((g) => ({
                title: g.title,
                items: Array.isArray(g.items)
                  ? g.items.filter((it) => it && it.label && (it.slug || it.to))
                  : [],
              }))
              .filter((g) => g.items.length > 0)
          : [];

        return {
          id:
            cat.id ||
            String(cat.label)
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-'),
          label: cat.label,
          ...(groups.length > 0 ? { groups } : { to: cat.to || '/contact#consultation' }),
        };
      });

    return {
      categories: normalizedCategories,
      detailMap,
    };
  }

  return {
    categories: getDefaultTopNavMenus(dynamicGuides),
    detailMap,
  };
};

export const getConditionTargetUrl = (item) => {
  if (!item) return '/services';
  if (item.to) return item.to;
  const serviceSlug =
    item.serviceSlug || CONDITIONS_DETAIL_MAP[item.slug]?.serviceSlug || '';
  if (serviceSlug && item.slug) {
    return `/services/${serviceSlug}?condition=${encodeURIComponent(item.slug)}`;
  }
  return `/conditions/${item.slug}`;
};
