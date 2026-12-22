/* K-12 - Kahoot!+ and Kahoot! EDU.
   Copy: present/copy/k12.md (source: decks/k12-2027.pdf, p<slide>). Converted from data/k12.draft.json. Schema: present/README.md.
   Images: k12/* = masters in img-src/k12 (from decks/k12-2027.pptx). Videos: media/k12/<id> (GIF demos -> WebM/MP4).
   Numbers baked into deck images are rendered as live text here (10M+, a full letter grade, #1, 14K / 245, 100+).
   Naming: the product formerly shown as "Kahoot! AI" is "Kahoot! Assistant" (decision 2026-12). */
(window.PRESENT = window.PRESENT || {}).segments = window.PRESENT.segments || {};
PRESENT.segments.k12 = {
  id: 'k12',
  product: 'Kahoot!+ and Kahoot! EDU',
  tagline: 'The all-in-one toolkit for educators',
  sections: [
    {
      id: 'lessons', tab: 'Slide sync', eyebrow: 'Slide sync',
      tile: { size: 'l', badge: 'New', title: 'Your slides, in sync.\nYour class, in the game.',
        visual: { type: 'img', src: 'tiles/k12-lessons', alt: 'Word cloud lesson on the big screen with Q&A and a student phone' } },
      beats: [
        { layout: 'split', bleed: true, wide: true,
          title: 'Your slides, in sync.\n*Your class, in the game.*',
          body: 'Import from Google Drive, OneDrive or Canva. They stay in sync.',
          visual: { type: 'img', src: 'figma/lecture-mode-wordcloud-qa-phone', style: 'top:8%;bottom:8%;left:-4%;right:0', pos: 'right center', alt: 'Word cloud lesson on the big screen with Q&A and a student phone' } },
        { layout: 'split', side: 'right', badge: 'New', eyebrow: 'Canva',
          title: 'Update it in Canva.\n*Your kahoot follows.*',
          body: 'Import your Canva slides and add questions in a few clicks.',
          visual: { type: 'img', src: 'k12/canva-import-slides-modal', style: 'inset:6% 4%', shadow: true, alt: 'Import slides: sync with Google Drive, OneDrive or Canva' } },
        { layout: 'split', eyebrow: 'Kahoot! Assistant',
          title: 'Kahootify your slides.',
          body: 'Turn your slides into interactive lessons. Generate questions from them.',
          visual: { type: 'img', src: 'figma/ai-kahootify-slides-collage', style: 'inset:0', alt: 'Imported slides with generated questions in between' } },
        { layout: 'split', side: 'right', eyebrow: 'Q&A',
          title: 'Give every student *a voice*.',
          body: 'Students ask during the session. Clear up confusion in real time.',
          visual: { type: 'img', src: 'figma/qa-questions-ask-phone', style: 'inset:3% 0', alt: 'Student questions with upvotes and the Ask a question panel' } },
        { eyebrow: 'Reports', layout: 'split', wide: true,
          title: 'Insights from *every game*.',
          body: 'Every game leaves a report, by student and by question.',
          visual: { type: 'img', src: 'k12/report-summary-ui', style: 'inset:4% 0', alt: 'Report: week review with 64% correct' } },
        { layout: 'photo', eyebrow: 'Reinforce',
          title: 'Learning that goes on\n*after the bell*.',
          body: 'Assign student-paced challenges that reinforce what was taught.',
          visual: { type: 'img', src: 'k12/photo-girls-laptops-smiling', style: 'inset:0', pos: '70% center', alt: 'Students smiling at their laptops in class' } }
      ]
    },
    {
      id: 'kahoot-ai', tab: 'Kahoot! Assistant', eyebrow: 'Kahoot! Assistant',
      tile: { size: 's', title: 'Any topic. Any PDF.\nA kahoot in seconds.',
        visual: { type: 'img', src: 'figma/ai-generate-button-cursor', alt: 'The Generate button' } },
      beats: [
        { layout: 'split', side: 'right', wide: true,
          title: 'A kahoot\n*in seconds*.',
          body: 'From any topic, document, trusted source, slides, presentation or website.',
          visual: { type: 'video', src: 'k12/ai-generator-topic', frame: true, style: 'inset:4% 0', alt: 'Kahoot! Assistant generating a kahoot from a topic' },
          footnote: 'Available in Kahoot!+ and Kahoot! EDU.' },
        { layout: 'split', wide: true, eyebrow: 'PDF documents',
          title: 'Your PDF in.\n*A kahoot out.*',
          body: 'Upload a file and get a kahoot, built from your own material.',
          visual: { type: 'video', src: 'k12/ai-generator-pdf', frame: true, style: 'inset:4% 0', alt: 'Generating a kahoot from a PDF document' } },
        { layout: 'split', side: 'right', eyebrow: 'Trusted sources',
          title: 'Search Wikipedia.\n*Pick. Generate.*',
          body: 'Generate kahoots from Wikipedia and other trusted sources.',
          visual: { type: 'img', src: 'k12/ai-wikipedia-search', style: 'inset:14% 0', alt: 'Wikipedia search for Fauna inside the generator' } },
        { layout: 'split', wide: true, eyebrow: 'Formats',
          title: 'Pick a format.\n*Make it yours.*',
          body: 'Micro lesson, vocab review, exit ticket, practice test, scenario practice, true or false.',
          visual: { type: 'img', src: 'k12/ai-generator-settings-detail', style: 'inset:4% 0', alt: 'Generator settings: experience, language, skill level, tone of voice and length' } }
      ]
    },
    {
      id: 'game-experiences', tab: 'Game experiences', eyebrow: 'Game experiences',
      tile: { size: 's', badge: 'New', title: 'One kahoot.\nMany ways to play.',
        visual: { type: 'img', src: 'tiles/k12-game-experiences', alt: 'A Kahootopia class island' } },
      beats: [
        { layout: 'gallery', ar: 0.78,
          title: 'Game experiences for\n*every learner*.',
          cards: [
            { img: 'k12/experience-cover-confidence', title: 'Confidence', note: 'Students rate their certainty to spot gaps. Competition, Accuracy.' },
            { video: 'k12/robot-run', title: 'Robot Run', note: 'Collect boosts. Outrun the robot. Student-paced, Class collaboration.' },
            { video: 'k12/tallest-tower', title: 'Tallest Tower', note: 'Build the tallest tower together. Student-paced, Team competition.' },
            { video: 'k12/submarine-squad', title: 'Submarine Squad', note: 'Boost the sub away from the fish. Student-paced, Class collaboration.' },
            { video: 'k12/color-kingdoms', title: 'Color Kingdoms', note: 'Spread your kingdom’s color. Student-paced, Team competition.' },
            { video: 'k12/treasure-trove', title: 'Treasure Trove', note: 'Tap the treasure as it flies. Student-paced, Competition.' },
            { video: 'k12/chill-art', title: 'Chill Art', note: 'Uncover a masterpiece together. Student-paced, Class collaboration.' },
            { img: 'k12/experience-cover-lost-pyramid', title: 'The Lost Pyramid', note: 'A strategy game won by discussing. Teacher-led, Discussion.' },
            { img: 'k12/experience-cover-accuracy', title: 'Accuracy', note: 'Classic with no speed bonus. Only accuracy counts. Competition, Accuracy.' }
          ] },
        { layout: 'split', side: 'right', wide: true, badge: 'New', eyebrow: 'Unplugged',
          title: 'No devices?\n*Still playable.*',
          body: 'The whole class answers on one shared screen. No student devices needed.',
          visual: { type: 'img', src: 'k12/unplugged-shared-screen', style: 'inset:10% 0', alt: 'A class answering together on one shared screen' } },
        { layout: 'split', wide: true, badge: 'New', eyebrow: 'Marble race',
          title: 'Everyone has *a chance*.',
          body: 'In Marble race every player starts with a free marble.',
          visual: { type: 'img', src: 'k12/marble-race-cover', style: 'inset:8% 0', alt: 'Marble race artwork with the four answer shapes' } },
        { eyebrow: 'Kahootopia', layout: 'center',
          title: 'Class islands that\n*grow as you learn*.',
          body: 'Every game earns rewards for the whole class. Buildings evolve, seasons bring events.',
          visual: { type: 'img', src: 'k12/kahootopia-island-hero', style: 'inset:0 6%', alt: 'A Kahootopia class island with the class on the podium' } },
        { layout: 'proof', number: '100+',
          title: 'unique rewards.',
          body: 'Earned by subject, game experience, class performance and special events.',
          visual: { type: 'stack', layers: [
            { src: 'k12/kahootopia-reward-rocket-station', style: 'left:2%;bottom:24%;width:16%;height:62%', alt: '' },
            { src: 'k12/kahootopia-reward-castle', style: 'left:19%;bottom:24%;width:15%;height:50%', alt: '' },
            { src: 'k12/kahootopia-reward-treasure-ship', style: 'left:35%;bottom:24%;width:15%;height:62%', alt: '' },
            { src: 'k12/kahootopia-reward-observatory', style: 'left:51%;bottom:24%;width:14%;height:52%', alt: '' },
            { src: 'k12/kahootopia-reward-gnome-astronaut', style: 'left:66%;bottom:24%;width:15%;height:56%', alt: '' },
            { src: 'k12/kahootopia-reward-mayan-pyramid', style: 'left:82%;bottom:24%;width:16%;height:50%', alt: '' }
          ] } },
        { layout: 'split', side: 'right', wide: true, eyebrow: 'Kahootopia! Tour',
          title: 'A course becomes\n*an adventure map*.',
          body: 'Kahootopia! Tour comes to life as students learn.',
          visual: { type: 'img', src: 'k12/kahootopia-tour-map', style: 'inset:8% 0', alt: 'Kahootopia! Tour map with stages and a Tour complete screen' } },
        { layout: 'split', eyebrow: 'Kahootopia! Leagues',
          title: 'Take on *other classes*.',
          body: 'Join or create leagues and take on other classes in friendly competition.',
          visual: { type: 'img', src: 'k12/kahootopia-leagues-globe', style: 'inset:4% 4%', alt: 'Kahootopia Leagues globe' } }
      ]
    },
    {
      id: 'math', tab: 'Math', eyebrow: 'Math',
      tile: { size: 's', badge: 'New', title: '245 skills.\nOne personal path.',
        visual: { type: 'img', src: 'tiles/k12-math', alt: 'A Math Missions practice screen' } },
      beats: [
        { layout: 'split', side: 'right', badge: 'New', eyebrow: 'Math Missions',
          title: 'Teach math *in new ways*.',
          body: 'Adaptive, curriculum-aligned practice for K⁠–⁠5. A personal path bridges skill gaps.',
          stats: [{ value: '14K', label: 'questions' }, { value: '245', label: 'skills' }, { value: 'K–5', label: 'grades' }],
          visual: { type: 'video', src: 'k12/math-missions-path', frame: true, scale: 1.1, style: 'inset:3% 0', alt: 'A Math Missions personal learning path' } },
        { layout: 'trio',
          title: 'Math games, *live or self-paced*.',
          items: [
            { video: 'k12/duck-duck-fractions', frame: true, title: 'Duck-Duck Fractions', text: 'Fuel the spaceship with fractions.' },
            { video: 'k12/pop-pop-multiplications', frame: true, title: 'Pop-Pop Multiplications', text: 'Multiply to fill the chest.' },
            { video: 'k12/kahoot-coding', frame: true, title: 'Kahoot! Coding', text: 'Logical thinking and coding.' }
          ] }
      ]
    },
    {
      id: 'schools', tab: 'Kahoot! EDU', eyebrow: 'Kahoot! EDU',
      tile: { size: 's', title: 'One license key.\nEvery teacher.',
        visual: { type: 'img', src: 'tiles/k12-schools', alt: 'A shared school library of kahoots with a quiz card' } },
      beats: [
        { layout: 'split', bleed: true, wide: true,
          title: 'One license key.\n*Every teacher.*',
          body: 'One universal key licenses every teacher, with a shared content repository.',
          visual: { type: 'img', src: 'figma/library-folders-kahoot-cards', style: 'inset:0 0 0 -4%', alt: 'Shared kahoots in Math, Spanish and History folders' } },
        { layout: 'split', side: 'right', wide: true, eyebrow: 'Security and control',
          title: 'SCIM, SSO and *admin control*.',
          body: 'Provision from your identity provider, sign in with SSO, control AI features.',
          visual: { type: 'img', src: 'k12/edu-scim-verify-detail', style: 'inset:6% 0', alt: 'Create a TXT record to verify your school domain' } },
        { layout: 'center', eyebrow: 'Integrations',
          title: 'Works with the tools\n*your school uses*.',
          body: 'Kahoot! EDU integrates with a variety of tools.',
          logoRow: [
            { src: 'k12/integration-google-classroom', alt: 'Google Classroom' },
            { src: 'k12/integration-microsoft-teams', alt: 'Microsoft Teams' },
            { src: 'k12/integration-canvas', alt: 'Canvas' },
            { src: 'k12/integration-schoology', alt: 'Schoology' },
            { src: 'k12/integration-clever', alt: 'Clever' },
            { src: 'k12/integration-moodle', alt: 'Moodle' },
            { src: 'k12/integration-blackboard', alt: 'Blackboard' },
            { src: 'k12/integration-brightspace', alt: 'Brightspace' },
            { src: 'k12/integration-itslearning', alt: 'itslearning' },
            { src: 'k12/integration-zoom', alt: 'Zoom' }
          ] }
      ]
    },
    {
      id: 'proof', tab: 'Proof', eyebrow: 'Proof',
      tile: { size: 'f', title: 'Used by 10M+ teachers.\nRanked #1 on evidence.',
        visual: { type: 'number', value: '#1', label: 'on the Global EdTech Evidence List', badgeList: [
          { src: 'k12/badge-iste-seal-2026-2028', alt: 'ISTE Seal' },
          { src: 'k12/badge-gold-efficacy-eduevidence-2026', alt: 'Gold Efficacy, EduEvidence' },
          { src: 'k12/badge-1edtech-trusted-apps-certified', alt: '1EdTech TrustEd Apps certified' },
          { src: 'k12/badge-instructure-essa-level-3', alt: 'ESSA Level 3' },
          { src: 'k12/badge-instructure-essa-level-4', alt: 'ESSA Level 4' }
        ] } },
      beats: [
        { layout: 'proof',
          title: 'Proven to boost\n*learning outcomes*.',
          stats: [
            { value: '10M+', label: 'teachers' },
            { value: 'A full letter grade', label: 'improvement*' },
            { value: '#1', label: 'on the Evidence List' }
          ],
          badges: [
            { src: 'k12/badge-1edtech-trusted-apps-certified', alt: '1EdTech TrustEd Apps certified' },
            { src: 'k12/badge-iste-seal-2026-2028', alt: 'ISTE Seal' },
            { src: 'k12/badge-gold-efficacy-eduevidence-2026', alt: 'Gold Efficacy, EduEvidence' },
            { src: 'k12/badge-instructure-essa-level-3', alt: 'ESSA Level 3' },
            { src: 'k12/badge-instructure-essa-level-4', alt: 'ESSA Level 4' }
          ],
          footnote: '*Source: International Centre for EdTech Impact, WiKIT.' },
        { layout: 'split', side: 'right', wide: true, eyebrow: 'Evidence',
          title: '#1 on the Global EdTech *Evidence List*.',
          body: 'Kahoot! ranks #1 across five impact dimensions.',
          stats: [{ value: '1,000+', label: 'certified products' }, { value: '75+', label: 'countries' }, { value: '150', label: 'researchers' }],
          visual: { type: 'img', src: 'k12/eduevidence-top-detail', style: 'inset:4% 0', alt: 'The EduEvidence list with Kahoot! at the top, rated Gold for efficacy' },
          footnote: 'Source: certifications.eduevidence.org' },
        { layout: 'photo', eyebrow: '10M+ teachers',
          title: 'Join 10 million teachers\n*and school leaders*.',
          body: 'Maximize attendance, boost student engagement and create interactive lessons.',
          visual: { type: 'img', src: 'k12/photo-classroom-hands-up', style: 'inset:0', pos: '60% center', alt: 'A class cheering with hands up' } }
      ]
    }
  ]
};
