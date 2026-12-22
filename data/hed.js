/* Higher education - Kahoot! 360 Education.
   Copy: present/copy/hed.md (source: 2027 deck decks/k12-2027.pdf, Kahoot! 360 Education section S60-S97). Schema: present/README.md.
   Images: hed/* = masters from decks/k12-2027.pptx (img-src/hed/manifest.json); live/* = live platform screenshots.
   Numbers are live text: 97% of the global top 500 universities (S88), a full letter grade (S87).
   Naming: "Kahoot! AI" is written Kahoot! Assistant in all visible text (decision 2026-12-21). No videos in S60-S97. */
(window.PRESENT = window.PRESENT || {}).segments = window.PRESENT.segments || {};
PRESENT.segments.hed = {
  id: 'hed',
  product: 'Kahoot! 360 Education',
  tagline: 'The engaging learning platform for students, faculty and staff',
  sections: [
    {
      id: 'lectures', tab: 'Lectures', eyebrow: 'Lectures',
      tile: { size: 'l', title: 'Same slides.\nA whole new lecture.',
        visual: { type: 'img', src: 'tiles/hed-lectures', alt: 'Lecture experience host screen with live results and Q&A' } },
      beats: [
        { layout: 'split', bleed: true, wide: true,
          title: 'Same slides.\n*A whole new lecture.*',
          body: 'Bring the slides you already teach with. Students take part.',
          visual: { type: 'img', src: 'hed/lecture-experience-host-ui', style: 'top:6%;bottom:6%;left:-14%;right:0', pos: 'right center', alt: 'Live question with results, join code, reactions and the Q&A panel on the host screen' } },
        { layout: 'split', side: 'right', eyebrow: 'Synced slides',
          title: 'Your slides stay *in sync*.',
          body: 'Import from Google Drive, OneDrive or Canva. Update the original; the kahoot follows.',
          visual: { type: 'img', src: 'live/import-slides-1', style: 'inset:8% 10%', shadow: true, alt: 'Import slides: sync with Google Drive, OneDrive or Canva, or upload a file' } },
        { layout: 'center', eyebrow: 'Templates',
          title: 'Start from\n*a higher‑ed template*.',
          body: 'Course kick-off, new topic, campus event energizer, departmental planning meeting.',
          visual: { type: 'img', src: 'hed/templates-higher-ed-2rows', alt: 'Higher-ed templates: course kick-off, campus event energizer, departmental planning meeting' } }
      ]
    },
    {
      id: 'student-voice', tab: 'Student voice', eyebrow: 'Student voice',
      tile: { size: 's', title: 'Every question heard.\nEven from the back row.',
        visual: { type: 'img', src: 'tiles/hed-student-voice', alt: 'A live word cloud on the big screen and a student phone answering a scale question' } },
      beats: [
        { layout: 'split', side: 'right', wide: true,
          title: 'Every question, *from every seat*.',
          body: 'Students submit questions in real time. Upvote, moderate and answer them live.',
          visual: { type: 'img', src: 'figma/qa-questions-ask-phone', style: 'inset:2% 0', alt: 'Student questions floating above the Ask host panel on a phone' } },
        { layout: 'split', wide: true, eyebrow: 'Polls and surveys',
          title: 'Polls, surveys *and NPS*.',
          body: 'Gather feedback live or asynchronously. Measure course satisfaction and make data-informed decisions.',
          visual: { type: 'img', src: 'hed/poll-scale-confidence-ui', style: 'inset:4% 0', alt: 'Scale question: how confident are you after this review, average 4.1' } },
        { layout: 'split', side: 'right', wide: true, eyebrow: 'Word clouds',
          title: 'A discussion\n*the whole hall* can see.',
          body: 'Word clouds and brainstorms turn student input into a visual discussion point.',
          visual: { type: 'img', src: 'hed/photo-student-laptop-brainstorm', style: 'inset:4% 0', alt: 'A student with a laptop and a live brainstorm on Romantic literature' } },
        { eyebrow: 'Assessment', layout: 'split', side: 'right', wide: true,
          title: 'Evaluate *before, during, after*.',
          body: 'Sliders, pin answer and multiple choice keep students learning at every step.',
          visual: { type: 'img', src: 'hed/slider-question-elasticity-ui', style: 'inset:3% 0', alt: 'Slider question on the modulus of elasticity, answered on a phone' } }
      ]
    },
    {
      id: 'kahoot-ai', tab: 'Kahoot! Assistant', eyebrow: 'Kahoot! Assistant',
      tile: { size: 's', title: 'Your course material.\nA kahoot in seconds.',
        visual: { type: 'img', src: 'hed/ai-creator-assistant-panel-ui', alt: 'Kahoot! Assistant: what would you like to create today?' } },
      beats: [
        { layout: 'split', side: 'right', wide: true,
          title: 'Save time with *Kahoot! Assistant*.',
          body: 'It writes the questions and suggests images, from a topic, document, trusted source, slides or website.',
          visual: { type: 'img', src: 'hed/ai-creator-assistant-panel-ui', style: 'inset:6% 0', alt: 'Kahoot! Assistant: import slides, PDF to kahoot, extract questions, create from topic' } },
        { layout: 'split', eyebrow: 'Extract questions',
          title: 'Course material in.\n*Questions out.*',
          body: 'Turn course materials into knowledge checks and assess student retention.',
          visual: { type: 'img', src: 'hed/ai-extract-sources-orb', style: 'inset:2% 6%', alt: 'Slides, PowerPoint and PDF syncing into a kahoot' } },
        { layout: 'split', side: 'right', eyebrow: 'In the editor',
          title: 'Help on *every slide*.',
          body: 'Autocompletes the question, answers and media. Suggests an image or a follow-up.',
          visual: { type: 'img', src: 'hed/kahoot-assistant-panel-ui', style: 'inset:16% 8%', shadow: true, alt: 'Autocomplete slide, Suggest image, Follow up and Generate more slides' } },
        { layout: 'split', wide: true, eyebrow: 'Formats',
          title: 'Nine formats. *Pick yours.*',
          visual: { type: 'img', src: 'live/ai-formats-detail', style: 'inset:4% 0', alt: 'Choose your format: quiz, question extractor, true or false, presentation, workshop, brainstorm' } }
      ]
    },
    {
      id: 'self-study', tab: 'Self-study', eyebrow: 'Self-study',
      tile: { size: 's', title: 'The lecture ends.\nThe learning doesn’t.',
        visual: { type: 'img', src: 'tiles/hed-self-study', alt: 'The self-study menu: learn, flashcards and solo play' } },
      beats: [
        { layout: 'split', wide: true,
          title: 'From cramming\n*to mastery*.',
          body: 'Assign kahoots as self-paced practice. Flashcards and Learn mode keep revision going.',
          visual: { type: 'img', src: 'hed/assignments-astronomy-ui', style: 'inset:4% 0', alt: 'Assignment question, Your learning progress and a new assignment on a phone' } },
        { layout: 'photo', eyebrow: 'Exam preparation',
          title: 'Revision, *right up to test day*.',
          body: 'Missed questions come back on repeat. One kahoot becomes a revision tool.',
          visual: { type: 'img', src: 'hed/photo-exam-prep-phone', style: 'inset:0', pos: '60% center', alt: 'A student practicing a kahoot on a phone' } },
        { eyebrow: 'Reports', layout: 'split', side: 'right', wide: true,
          title: 'See who’s stuck. *While it matters.*',
          body: 'Every session leaves a report that flags knowledge gaps early.',
          visual: { type: 'img', src: 'hed/report-phone-detail', style: 'inset:4% 0', alt: 'Report on a phone: who has not completed, difficult questions, who needs help' } },
        { layout: 'photo', eyebrow: 'Attendance',
          title: 'Turn sessions into *attendance*.',
          body: 'Capture real names with player identifier. See who joined, who finished and who didn’t.',
          visual: { type: 'img', src: 'hed/photo-attendance-report-laptop', style: 'inset:0', pos: '65% center', alt: 'A lecturer reviewing an attendance report on a laptop' } }
      ]
    },
    {
      id: 'campus-wide', tab: 'Campus-wide', eyebrow: 'Campus-wide',
      tile: { size: 's', title: 'Built for lectures.\nUsed across campus.',
        visual: { type: 'img', src: 'tiles/hed-campus-wide', alt: 'Kahoot! 360 inside the campus tools: Canvas, Moodle, Blackboard, D2L, Teams, Zoom' } },
      beats: [
        { layout: 'split', side: 'right',
          title: 'Campus‑wide learning\n*and upskilling*.',
          body: 'Courses from instructor development to staff compliance. Live and self-paced, in one course.',
          visual: { type: 'img', src: 'hed/course-onboarding-new-faculty-ui', style: 'inset:2% 4%', alt: 'Onboarding new faculty course with stories and activities' } },
        { layout: 'split', eyebrow: 'Stories',
          title: 'Bite-sized *stories*.',
          body: 'Interactive, visual learning inside courses, consumable in less than 7 minutes.',
          visual: { type: 'stack', layers: [
            { src: 'hed/story-allergen-intro-phone', style: 'left:8%;top:4%;width:42%;bottom:4%', alt: 'Allergen Safety Awareness story, intro' },
            { src: 'hed/story-allergen-diagram-phone', style: 'left:50%;top:12%;width:42%;bottom:0', alt: 'Allergen Safety Awareness story, diagram' }
          ] } },
        { layout: 'gallery', ar: 1,
          title: 'More than an *instructor tool*.',
          cards: [
            { img: 'hed/photo-faculty-training-group', title: 'Faculty training', badge: 'New', note: 'Training for all staff.' },
            { img: 'hed/photo-student-life-big-screen', title: 'Student life', note: 'Orientation students remember.' },
            { img: 'hed/photo-staff-meeting-brainstorm', title: 'Staff meetings', note: 'Input from every colleague.' },
            { img: 'hed/photo-virtual-learning-story', title: 'Virtual learning', note: 'Checkpoints for distance learners.' },
            { img: 'hed/photo-branded-app-phone', title: 'Your brand', note: 'Your colors in every session.' }
          ] },
        { eyebrow: 'Ecosystem', layout: 'split', wide: true,
          title: 'Integrate with *your LMS*.',
          body: 'Moodle, Blackboard, Canvas or Brightspace. No separate logins; grading and attendance automated.',
          chips: ['Integrations', 'LMS', 'SSO and security', 'Compliance'],
          visual: { type: 'img', src: 'hed/lms-integrations-ring', style: 'inset:2% 0', alt: 'Integrations around a live kahoot' } },
        { layout: 'split', side: 'right', eyebrow: 'SCIM and SSO',
          title: 'Automate your *user management*.',
          body: 'Provision users from your identity provider. Sign in with institution credentials.',
          visual: { type: 'img', src: 'hed/sso-login-idp-ring', style: 'inset:2% 6%', alt: 'Login with identity providers around the sign-in screen' } },
        { layout: 'split', bleed: true, wide: true, eyebrow: 'Site license',
          title: 'One license key.\n*Your whole campus.*',
          body: 'Distribute licenses with a universal key. Set up a shared content repository.',
          visual: { type: 'img', src: 'hed/team-space-northwood-folders', style: 'inset:0 0 0 -4%', alt: 'Northwood team space with shared folders' } }
      ]
    },
    {
      id: 'proof', tab: 'Proof', eyebrow: 'Proof',
      tile: { size: 'f', title: 'The global top 500.\nAlready on Kahoot!',
        visual: { type: 'number', value: '97%', label: 'of the global top 500 universities', logoList: [
          { src: 'hed/logo-harvard', alt: 'Harvard University' },
          { src: 'hed/logo-stanford', alt: 'Stanford University' },
          { src: 'hed/logo-mit', alt: 'MIT' },
          { src: 'hed/logo-oxford', alt: 'University of Oxford' },
          { src: 'hed/logo-cambridge', alt: 'University of Cambridge' },
          { src: 'hed/logo-yale', alt: 'Yale University' },
          { src: 'hed/logo-imperial', alt: 'Imperial College London' },
          { src: 'hed/logo-berkeley', alt: 'UC Berkeley' }
        ] } },
      beats: [
        { layout: 'proof', number: '97%', cls: 'logos-big',
          title: 'of the global top 500\nuniversities *use Kahoot!*',
          logoList: [
            { src: 'hed/logo-harvard', alt: 'Harvard University' },
            { src: 'hed/logo-stanford', alt: 'Stanford University' },
            { src: 'hed/logo-mit', alt: 'MIT' },
            { src: 'hed/logo-oxford', alt: 'University of Oxford' },
            { src: 'hed/logo-cambridge', alt: 'University of Cambridge' },
            { src: 'hed/logo-yale', alt: 'Yale University' },
            { src: 'hed/logo-imperial', alt: 'Imperial College London' },
            { src: 'hed/logo-berkeley', alt: 'UC Berkeley' }
          ],
          footnote: 'Source: The Times Higher Education World University Rankings (2023).' },
        { layout: 'proof', eyebrow: 'Outcomes',
          title: 'Increased engagement\n*improves outcomes*.',
          stats: [
            { value: 'A full letter grade', label: 'improvement in student outcomes' }
          ] }
      ]
    }
  ]
};
