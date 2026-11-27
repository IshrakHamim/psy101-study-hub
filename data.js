// PSY 101 study content — built from Lectures 1–7 (BRAC University, Fall 2026)
const CHAPTERS = [
/* ───────────────────────── 1. INTRO ───────────────────────── */
{
  id: "intro", num: 1, lecture: "Lecture 1", title: "Introduction to Psychology", icon: "🧠", color: "#7c5cff",
  oneLiner: "Psychology is the scientific study of behavior and mental processes: why we think, feel and act the way we do.",
  sections: [
    { h: "What does 'psychology' mean?",
      body: `The word comes from two Greek words: <b>psyche</b> (soul or mind) and <b>logia</b> (study). So psychology literally means <i>"the study of the mind."</i> The symbol <b>Ψ</b> (psi) is the first letter of psyche.<br><br>Today we define it as <b>the scientific study of human nature, behavior and mental processes</b>. The key word is <i>scientific</i>: psychologists test ideas with evidence instead of just guessing.`,
      example: "When you wonder why you procrastinate before exams, or why a song makes you nostalgic, you're asking psychological questions." },
    { h: "Roots: from philosophy to science",
      body: `<ul>
<li><b>Aristotle (384–322 BCE)</b>: the Greek philosopher who theorised about learning, memory, motivation, emotion, perception and personality. Psychology <i>started as philosophy</i>.</li>
<li><b>Wilhelm Wundt</b> opened the <b>first psychology laboratory</b> at Leipzig University, Germany. This is when psychology became a separate science. <span class="note">(Your slide says 1897; most textbooks give <b>1879</b>.)</span></li>
<li>Early psychology focused on <b>inner sensations, images and feelings</b> (introspection).</li>
<li><b>1920–1960: Behaviorism.</b> <b>John B. Watson</b> and <b>B.F. Skinner</b> said psychology should study only <b>observable behavior</b>, because you can't measure what's "inside" someone directly.</li>
</ul>`,
      example: "Think of it as moving from armchair thinking ('I think memory works like…') to lab testing ('Let's measure how many words people remember')." },
    { h: "What do psychologists study?",
      body: `The brain • Perception • Cognition (thinking) • Emotion • Personality • Development • Psychopathology (mental disorders) • Social and group interactions.<br><br>Psychology connects <b>biology</b> (the brain), <b>the mind</b> (thoughts and feelings) and <b>society</b> (other people).` },
    { h: "Fun demos from class (perception, memory and thinking)",
      body: `<ul>
<li><b>"PARIS IN THE THE SPRING"</b> and <b>"ONE WAY NOT DO ENTER"</b>: most people don't notice the doubled or jumbled word. Your brain reads what it <i>expects</i> to see. This is <b>top-down processing</b>.</li>
<li><b>The Stroop effect</b>: naming the <i>ink colour</i> of the word "<span style="color:#2a9d8f">RED</span>" is slow, because reading is <b>automatic</b> and colour-naming is <b>controlled</b>. The automatic process interferes with the controlled one, so your reaction time goes up.</li>
</ul>`,
      example: "Stroop in real life: someone tells you 'turn left' while pointing right, and you hesitate. Two signals are fighting each other." },
    { h: "Mental health vs. mental illness",
      body: `<b>Mental health</b> is your overall emotional, psychological and social well-being, and <i>everyone</i> has it, just like physical health. <b>Mental illness</b> is a diagnosable condition (e.g., depression, anxiety disorders) that significantly affects thinking, mood or behavior. You can have poor mental health without a mental illness, such as stress in exam week, and someone with a mental illness can still have periods of good mental health.` },
    { h: "Psychology's subfields",
      table: [["Subfield","What it focuses on","Everyday example"],
        ["Experimental","Sensing, perceiving, learning, thinking","Lab study on reaction time"],
        ["Developmental","Change from conception to death","How toddlers learn language"],
        ["Counseling","Helping people understand themselves and make positive changes","University counseling center"],
        ["Clinical","Study, diagnosis and treatment of psychological disorders","Therapy for depression"],
        ["Educational","Teaching and learning processes","Designing better study methods"],
        ["Environmental","People and their physical environment","Effect of noise or green space on mood"],
        ["Social","How others affect our thoughts, feelings and actions","Peer pressure, conformity"],
        ["Health","Psychological factors and physical illness","Stress weakening the immune system"],
        ["Cognitive","Higher mental processes (memory, thinking, problem-solving)","How we make decisions"],
        ["School","Counseling school children with academic or emotional problems","Helping a child with ADHD"],
        ["Industrial/Organizational","Psychology of the workplace","Hiring, motivation, burnout"],
        ["Sport","Psychology of athletes and exercise","Managing pressure before a match"]] }
  ],
  keyTerms: [
    ["Psychology","The scientific study of behavior and mental processes (psyche = soul/mind, logia = study)."],
    ["Wilhelm Wundt","Opened the first psychology lab at Leipzig, Germany. He is often called the 'father of experimental psychology'."],
    ["Behaviorism","1920–60 approach (Watson, Skinner): study only observable behavior."],
    ["Stroop effect","A delay in reaction time when an automatic process (reading) interferes with a controlled one (naming the ink colour)."],
    ["Top-down processing","Using expectations and prior knowledge to interpret input (e.g., missing 'THE THE')."]
  ],
  current: [
    "Mental health awareness is growing among university students worldwide, and many universities (including BRAC) now offer counseling services. This is counseling psychology in action.",
    "Psychology now overlaps with technology: researchers study social-media use, screen addiction and how people interact with AI chatbots."
  ],
  essayTip: "For intro questions, connect a subfield to your own life (e.g., 'As a student, educational psychology explains…'). Mention that psychology is a <b>science</b> and how it moved from philosophy to labs."
},

/* ───────────────────────── 2. RESEARCH ───────────────────────── */
{
  id: "research", num: 2, lecture: "Lecture 4", title: "Research Methods", icon: "🔬", color: "#0ea5e9",
  oneLiner: "Psychologists use the scientific method, critical thinking and careful research designs to find out what's actually true rather than what just seems true.",
  sections: [
    { h: "What is research?",
      body: `<b>Research</b> is a <b>systematic process of inquiry</b> to discover new information, establish facts or solve practical problems. "Systematic" means following clear, planned steps rather than random guessing.` },
    { h: "Critical thinking",
      body: `Critical thinking means <b>not accepting claims at face value</b>. It is objective: you analyse and evaluate evidence to form a sound judgement. According to <b>Brookfield (1987)</b>, it involves:
<ol><li><b>Identifying and challenging assumptions</b> (the core of critical thinking)</li>
<li><b>Considering context</b>: does this apply everywhere?</li>
<li><b>Imagining and exploring alternatives</b>: could something else explain it?</li>
<li>This leads to <b>reflective skepticism</b>: healthy doubt until evidence is strong.</li></ol>
<b>Why it matters in psychology:</b> psychology is built on <b>evidence-based arguments</b>, and there's a lot of pop-psychology misinformation online.`,
      example: "A viral video says 'People who wake up at 5 a.m. are more successful.' A critical thinker asks: who was studied? Is it causation? Maybe successful people simply have flexible jobs?" },
    { h: "What makes something scientific?",
      body: `The <b>scientific method</b>. Good science is:
<ul><li><b>Falsifiable</b>: it can be proven wrong by evidence. ("Ghosts exist but can't be detected" is <i>not</i> falsifiable.)</li>
<li><b>Probabilistic</b>: findings are about likelihoods, not 100% certainties ("most people…", "on average…").</li>
<li><b>Explanatory</b>: it explains <i>why</i> something happens.</li>
<li><b>Descriptive</b>: it carefully describes what happens.</li>
<li><b>Correlational/causal</b>: it identifies relationships between variables.</li></ul>` },
    { h: "Correlation ≠ Causation ⭐",
      body: `<b>Correlation</b> = two variables are related (they change together). It does <b>NOT</b> prove one causes the other.<br><br>
<b>Slide example:</b> Students who sleep less report more stress. But:
<ul><li>Maybe less sleep → more stress</li><li>Maybe stress → less sleep (<b>reverse direction</b>)</li><li>Maybe a <b>third variable</b> (heavy workload) causes both</li></ul>
Only an <b>experiment</b> (where you manipulate one variable) can show cause and effect.`,
      example: "Ice-cream sales and drowning both rise in summer. Ice cream doesn't cause drowning; hot weather (a third variable) causes both." },
    { h: "Types of research",
      table: [["Type","What it does","Example"],
        ["Basic","Increase knowledge and build theories","How memory works in the brain"],
        ["Applied","Solve real-life problems","Does therapy reduce depression?"],
        ["Quantitative","Numbers, statistics, measurement","Stress measured on a scale"],
        ["Qualitative","Interviews, observations, meanings","Interviewing trauma survivors"],
        ["Experimental","Manipulate a variable to find <b>cause and effect</b>","Does sleep deprivation affect attention?"],
        ["Correlational","Is there a relationship?","Social media use vs. anxiety"],
        ["Descriptive","Describe a population","Survey on exam anxiety"],
        ["Case study","In-depth study of one person or small group","One patient with DID; Phineas Gage"],
        ["Longitudinal","<b>Same people</b> over a <b>long time</b>","Follow children for 10 years"],
        ["Cross-sectional","<b>Different age groups</b> at <b>one time</b>","Stress in teens vs. adults now"],
        ["Action","Solve a problem in a specific setting","Improve classroom behavior"],
        ["Mixed-method","Quantitative + qualitative","Surveys + interviews on burnout"]] },
    { h: "Components of a research study",
      body: `<b>Problem/Topic</b> → <b>Literature review</b> (what's already known) → <b>Hypothesis</b> (testable prediction) → <b>Variables</b> → <b>Research design</b> → <b>Data collection</b> → <b>Data analysis</b> → <b>Results</b> → <b>Discussion</b> → <b>Conclusion</b> → <b>References</b>.<br><br>
<b>Variables:</b><ul><li><b>Independent variable (IV)</b>: what the researcher <b>changes</b> (hours of sleep)</li><li><b>Dependent variable (DV)</b>: what is <b>measured</b> (memory score). The DV <i>depends</i> on the IV.</li></ul>`,
      example: "Q: 'Does listening to music while studying affect test scores?' IV = music vs. no music; DV = test score." },
    { h: "Null vs. alternative hypothesis",
      body: `<ul><li><b>Null hypothesis (H₀)</b>: there is <b>no</b> significant effect, difference or relationship. "There is no significant relationship between stress and memory."</li>
<li><b>Alternative hypothesis (H₁)</b>: there <b>is</b> a significant effect or relationship. "There is a significant relationship between stress and memory."</li></ul>
Researchers try to <i>reject</i> H₀ using data.` },
    { h: "Ethics: informed consent",
      body: `Participants must give <b>informed consent</b>: they know what the study involves, that it's voluntary, and that they can withdraw anytime. Other ethics: confidentiality, protection from harm, and debriefing afterwards. (Little Albert, from the Learning chapter, would be considered <b>unethical</b> today.)` },
    { h: "Problems in psychological experiments",
      body: `<ul>
<li><b>Who is in your experiment?</b> The sample should be <b>randomly recruited</b> and <b>randomly assigned</b> to conditions so results <b>generalize</b> to people in general. (Many studies only use Western university students.)</li>
<li><b>Demand characteristics / experimenter bias</b>: participants behave how they think the researcher <i>wants</i>. <i>Classic study (Orne):</i> people were given <b>200 sheets of random digits</b> to add pairwise, a pointless task, and they kept going for <b>hours</b> just because they were in an experiment.</li>
<li><b>Experimenter effects</b>: the researcher's expectations change results. <i>Rosenthal's rats:</i> students were told their rats were "<b>maze-bright</b>" or "<b>maze-dull</b>". The rats were actually identical, yet the "bright" rats performed <b>significantly better</b>, because students treated them differently. The fix is a <b>double-blind</b> design.</li>
<li><b>Confirmation bias</b>: we look for evidence that <b>confirms</b> what we already believe and ignore evidence against it.</li></ul>`,
      example: "Confirmation bias: if you believe 'astrology is accurate,' you remember the horoscopes that came true and forget the ones that didn't." }
  ],
  keyTerms: [
    ["Research","A systematic process of inquiry to discover information, establish facts or solve problems."],
    ["Critical thinking","Objectively analysing and evaluating information; challenging assumptions and exploring alternatives (Brookfield, 1987)."],
    ["Falsifiable","A claim can be tested and potentially proven wrong."],
    ["Correlation","A relationship between two variables. It does not prove causation."],
    ["Independent variable","The variable the researcher manipulates (the cause)."],
    ["Dependent variable","The variable that is measured (the effect)."],
    ["Null hypothesis (H₀)","Predicts no significant effect or relationship."],
    ["Alternative hypothesis (H₁)","Predicts a significant effect or relationship exists."],
    ["Longitudinal","Same participants studied over a long period."],
    ["Cross-sectional","Different age groups compared at one point in time."],
    ["Demand characteristics","Cues that make participants act as they think the researcher wants."],
    ["Experimenter effect","The researcher's expectations influence the results (maze-bright/dull rats)."],
    ["Confirmation bias","Seeking evidence that supports our beliefs and ignoring contradicting evidence."]
  ],
  current: [
    "Debate on social media and teen mental health: many studies find a <b>correlation</b> between heavy social-media use and anxiety or depression, but researchers still argue about <b>causation</b>. Anxious teens might also use social media more. This is a perfect real-world correlation ≠ causation example.",
    "Psychology's <b>'replication crisis'</b>: in large projects (e.g., the Open Science Collaboration, 2015), many famous findings didn't replicate when repeated, so psychologists now push for pre-registration, larger samples and open data."
  ],
  essayTip: "Always give a <b>concrete study design</b>: state the IV, DV, H₀ and H₁. For bias questions, describe the maze-bright rats study and connect confirmation bias to social-media 'echo chambers'."
},

/* ───────────────────────── 3. BIOLOGY ───────────────────────── */
{
  id: "biology", num: 3, lecture: "Lecture 2", title: "The Biology of Mind", icon: "⚡", color: "#f43f5e",
  oneLiner: "Every thought, feeling and action comes from your brain: 86 billion neurons talking to each other with electrical signals and chemical messengers.",
  sections: [
    { h: "Brain fun facts",
      body: `<ul><li>Weighs about <b>1.3–1.4 kg</b>, like a small watermelon</li><li>About <b>86 billion neurons</b></li><li>Signals travel up to <b>430 km/h</b></li><li>About <b>75% water</b>, <b>60% fat</b>, and soft like jelly, yet it controls your whole world</li></ul>` },
    { h: "Main parts of the brain",
      body: `<ul><li><b>Cerebrum</b>: the <b>largest</b> part. Thinking, learning, remembering, speaking, emotions.</li>
<li><b>Cerebellum</b> ("little brain", at the back and bottom): <b>balance and coordinated movement</b>.</li>
<li><b>Brainstem</b>: <b>automatic survival functions</b> like breathing, heartbeat and digestion.</li></ul>`,
      example: "Riding a bike without falling uses the cerebellum. Planning your weekend uses the cerebrum. Breathing while asleep uses the brainstem." },
    { h: "The four lobes of the cerebral cortex",
      table: [["Lobe","Location","Main job"],
        ["Frontal","Front","Planning, decision-making, personality, self-control, speech production (Broca's area)"],
        ["Parietal","Top","Touch and body sensations, spatial awareness"],
        ["Temporal","Sides (near ears)","Hearing (auditory cortex), language comprehension, memory"],
        ["Occipital","Back","Vision (visual cortex)"]] ,
      example: "Memory trick: <b>F</b>rontal = <b>F</b>uture planning, <b>P</b>arietal = <b>P</b>hysical touch, <b>T</b>emporal = <b>T</b>unes (hearing), <b>O</b>ccipital = <b>O</b>ptics (vision)." },
    { h: "The limbic system (emotion and memory center)",
      body: `<ul><li><b>Amygdala</b>: <b>fear and emotion</b> (fight-or-flight)</li>
<li><b>Hippocampus</b>: forms <b>new memories</b></li>
<li><b>Hypothalamus</b>: the "command center" for hunger, thirst, temperature and body rhythms. It controls the pituitary gland.</li>
<li><b>Pituitary gland</b>: the "master gland" that releases hormones</li></ul>` },
    { h: "Neurons: the messengers",
      body: `A <b>neuron</b> (nerve cell) is the basic unit of the nervous system that <b>transmits information</b>.<br>
<b>Parts:</b> dendrites (receive) → cell body → axon (sends) → axon terminals → synapse (gap to next neuron).<br><br>
<b>Three types</b>, shown with the hot-stove example:
<ol><li><b>Sensory neurons</b>: carry signals <b>from</b> the senses <b>to</b> the CNS. "This is HOT!" travels from your skin to the spinal cord and brain.</li>
<li><b>Interneurons</b>: <b>connect</b> neurons inside the CNS. In the spinal cord they link sensory to motor neurons for a fast reflex.</li>
<li><b>Motor neurons</b>: carry signals <b>from</b> the CNS <b>to</b> muscles and glands, so you pull your hand away.</li></ol>`,
      example: "Remember <b>SIM</b>: Sensory → Interneuron → Motor." },
    { h: "Neurotransmitters: chemical messengers",
      body: `A <b>neurotransmitter</b> is a chemical released at the end of a nerve fibre when a nerve impulse arrives. It crosses the synapse to pass the message on.
<ul><li><b>Serotonin</b>: mood, behavior, sleep, memory. <i>Low levels are linked to depression.</i></li>
<li><b>Dopamine</b>: released during enjoyable activities (reward and motivation). <i>Too much is linked to impulsiveness and aggression.</i></li>
<li><b>Endorphins</b>: the body's natural painkillers that create feelings of pleasure, e.g. "runner's high".</li>
<li>Also good to know: <b>Acetylcholine</b> (muscle movement, memory), <b>GABA</b> (calming, inhibitory), <b>Norepinephrine</b> (alertness, arousal).</li></ul>`,
      example: "That little rush when your phone buzzes with a 'like' is dopamine. That's why apps are designed to be so hard to put down." },
    { h: "Dan Siegel's Hand Model of the Brain ✋",
      body: `Make a fist with your thumb tucked inside:
<ul><li><b>Wrist and forearm</b> = brainstem and spinal cord (survival)</li>
<li><b>Thumb</b> = <b>amygdala / limbic system</b>, the "fear center" (fight, flight, freeze, big emotions)</li>
<li><b>Fingers folded over</b> = <b>prefrontal cortex</b>, the "thinking brain" or "wise leader" (logic, empathy, self-control, consequences)</li></ul>
<b>"Flipping your lid"</b>: when you're very angry or scared, the fingers lift up, so the prefrontal cortex disconnects and the amygdala takes over. You can't think rationally.<br><br>
The amygdala signals the <b>hypothalamus</b>, which activates the <b>autonomic nervous system</b>:
<ul><li><b>Sympathetic</b>: fight, flight, freeze, collapse (the accelerator)</li><li><b>Parasympathetic</b>: rest and digest (the brake)</li></ul>
We all need <b>felt safety, attachment and regulation</b> to stay "lid-closed".`,
      example: "During a heated argument you say something you regret. You 'flipped your lid'. Taking deep breaths activates the parasympathetic system and lets your prefrontal cortex come back online." },
    { h: "Phineas Gage (1848) 🚂",
      body: `A responsible, hard-working 25-year-old railway foreman in Vermont, USA. An explosion sent a <b>tamping iron</b> (3 ft 7 in long, 6 kg) <b>through his head</b>, mainly damaging his <b>frontal lobe</b>. He survived and was back at work by 1849, but his <b>personality changed</b>: he became impulsive, rude and unreliable. His employers wouldn't give him his job back. Friends said he was <i>"no longer Gage."</i><br><br>
<b>Lesson:</b> the <b>frontal lobe controls personality, self-control and decision-making</b>. This was one of the first clues that specific brain areas have specific functions.` },
    { h: "Broca's area and Broca's aphasia",
      body: `<b>Paul Broca (1824–1880)</b> studied a patient who could understand speech but could say only one word ("tan").<br>
<ul><li><b>Broca's area</b> (left frontal lobe): <b>speech production</b></li>
<li><b>Broca's aphasia</b>: damage there causes difficulty <b>producing</b> speech. It is slow and <b>telegraphic</b>, with content words only ("Walk… dog… park"), no complex grammar, but <b>comprehension is mostly normal</b>.</li>
<li><i>Compare:</i> <b>Wernicke's area</b> (left temporal lobe) handles <b>understanding</b> language. Damage there causes fluent but meaningless speech.</li></ul>` },
    { h: "Left brain vs. right brain",
      body: `The two hemispheres <b>specialize</b>: the <b>left</b> is usually dominant for language and logic, and the <b>right</b> for spatial tasks, faces and emotion. They communicate through the <b>corpus callosum</b>. Split-brain studies, where the corpus callosum is cut, showed each side can process information separately. <b>But</b> the idea that people are "left-brained" or "right-brained" personalities is a <b>myth</b>: we use both hemispheres together.` },
    { h: "Brain fitness and the teenage brain",
      body: `<b>How to keep your brain healthy:</b> 😴 sound sleep • 🥗 eat well • 🏃 exercise • ✍️ write things down • 🧘 slow down.<br><br>
<b>Teenage brain:</b> the <b>prefrontal cortex</b> (self-control) is the <b>last part to mature</b> (around the mid-20s), while the emotional limbic system develops earlier. This helps explain teen risk-taking and strong emotions. The brain is also very <b>plastic</b> (changeable) at this age.` }
  ],
  keyTerms: [
    ["Cerebrum","Largest brain part: thinking, learning, memory, speech, emotion."],
    ["Cerebellum","Controls balance and coordinated movement."],
    ["Brainstem","Controls automatic functions: breathing, heartbeat, digestion."],
    ["Neuron","Nerve cell; basic unit that transmits information."],
    ["Sensory neuron","Carries signals from sense receptors to the CNS."],
    ["Motor neuron","Carries signals from the CNS to muscles and glands."],
    ["Interneuron","Connects neurons within the CNS (e.g., in reflexes)."],
    ["Neurotransmitter","Chemical messenger released at nerve endings that crosses the synapse."],
    ["Serotonin","Mood, sleep, memory; low levels linked to depression."],
    ["Dopamine","Reward and pleasure; excess linked to impulsiveness."],
    ["Endorphins","Natural painkillers; feelings of pleasure."],
    ["Amygdala","Fear and emotion center."],
    ["Hippocampus","Forms new memories."],
    ["Hypothalamus","Command center: hunger, thirst, temperature; activates the autonomic nervous system."],
    ["Prefrontal cortex","The 'wise leader': logic, planning, self-control, empathy."],
    ["Flipping your lid","When strong emotion lets the amygdala override the prefrontal cortex (Siegel)."],
    ["Sympathetic NS","Fight/flight/freeze response."],
    ["Parasympathetic NS","Rest and digest; calms the body."],
    ["Broca's aphasia","Damage to Broca's area: telegraphic speech, comprehension intact."],
    ["Phineas Gage","Frontal lobe injury (1848) changed his personality."]
  ],
  current: [
    "<b>Neuroplasticity</b>: the brain rewires with experience. London taxi drivers who memorised the city's streets had a larger hippocampus (Maguire, 2000). Learning a language or instrument physically changes your brain.",
    "<b>Brain-computer interfaces</b> (e.g., Neuralink's human trials since 2024) let paralysed people control computers with neural signals. This is motor-neuron science turned into technology.",
    "Social media apps use <b>variable dopamine rewards</b> (likes, notifications), which is why researchers worry about compulsive phone use."
  ],
  essayTip: "Use Siegel's hand model to explain a personal moment of anger or exam panic. That's exactly the 'example from your life' that reflective questions want. Mention the amygdala, prefrontal cortex and sympathetic/parasympathetic systems by name."
},

/* ───────────────────────── 4. SENSATION & PERCEPTION ───────────────────────── */
{
  id: "sensation", num: 4, lecture: "Lecture 3", title: "Sensation & Perception", icon: "👁️", color: "#f59e0b",
  oneLiner: "Sensation is your senses picking up raw data; perception is your brain making sense of that data.",
  sections: [
    { h: "Sensation vs. perception ⭐",
      body: `<ul><li><b>Sensation</b>: how our <b>sensory receptors and nervous system receive and represent stimulus energies</b> (light, sound waves, pressure) from the environment. <i>Detecting.</i></li>
<li><b>Perception</b>: <b>selecting, organizing and interpreting</b> sensory information so we recognise meaningful objects and events. <i>Understanding.</i></li></ul>
<b>How they work together:</b>
<ol><li><b>Sensation occurs</b>: sense organs absorb energy, and receptors convert it into <b>neural impulses</b> (this conversion is called <i>transduction</i>) that go to the brain.</li>
<li><b>Perception follows</b>: the brain organises and translates the signals into something meaningful.</li></ol>`,
      example: "Your ears sense sound waves (sensation). Your brain recognises 'that's my mom calling my name' (perception)." },
    { h: "Our senses: more than five!",
      body: `Vision, hearing, smell, taste and touch, <b>plus</b>:
<ul><li><b>Vestibular sense</b>: balance and eye movement (inner ear). It's why you feel dizzy after spinning.</li>
<li><b>Proprioception</b>: knowing where your body parts are without looking. Example: touching your nose with your eyes closed.</li></ul>
All senses work <b>together as a team</b> to help us navigate the world.` },
    { h: "Bottom-up vs. top-down processing",
      body: `<ul><li><b>Bottom-up</b>: starts with raw sensory data and builds up ("What am I seeing?").</li><li><b>Top-down</b>: uses <b>expectations, knowledge and experience</b> to interpret ("I know what this probably is").</li></ul>
Perception uses both. "PARIS IN THE THE SPRING" fools you because of top-down processing.` },
    { h: "Selective attention",
      body: `The process of <b>separating what's important from what's irrelevant</b>. It is shaped by <b>motivation</b> and your personal frame of reference.<br><br><b>Slide example:</b> students in class focus on the teacher and slides; students walking past the room notice who's inside and who the teacher is. It's the same scene, but different things get noticed.`,
      example: "The 'cocktail party effect': in a noisy party you tune out the chatter but instantly hear someone say your name." },
    { h: "Perceptual expectancy (perceptual set)",
      body: `We perceive the world according to our <b>past experiences, culture and biology</b>. We see what we <i>expect</i> to see.<br><b>Slide example:</b> you don't understand a painting until someone explains it, and then you suddenly "see" things you missed before.`,
      example: "If someone tells you a song has hidden lyrics, you suddenly 'hear' them every time." },
    { h: "Thresholds",
      body: `<b>Threshold</b> = the minimum stimulation needed to detect a stimulus. It's the broad, general term.
<ul><li><b>Absolute threshold</b>: the <b>smallest amount</b> of a stimulus a person can detect <b>50% of the time</b>. Examples: the faintest sound in a quiet room, the dimmest light in the dark.</li>
<li><b>Difference threshold / JND (just noticeable difference)</b>: the <b>smallest difference</b> between two stimuli you can detect. Examples: 1 kg vs. 1.1 kg, the TV volume going up slightly, a small change in room brightness.</li></ul>
Absolute threshold is <i>one specific type</i> of threshold, a narrower concept.`,
      example: "JND in marketing: companies shrink chocolate bars by a few grams ('shrinkflation') hoping the change is below your JND." },
    { h: "Sensory adaptation",
      body: `<b>Diminished sensitivity as a result of constant stimulation.</b> Your senses stop "reporting" things that don't change, which frees attention for new information.<br>Slide examples: a <b>chef</b> stops noticing the heat of frying oil, and a <b>construction worker</b> stops noticing the noise of the machines.`,
      example: "You stop smelling your own perfume after a few minutes, or stop feeling your watch on your wrist." },
    { h: "Signal detection theory (SDT)",
      body: `Detecting a stimulus isn't just about the senses. It also depends on <b>expectations, motivation and alertness</b>. There are four outcomes:
<table class="mini"><tr><th></th><th>Say "YES"</th><th>Say "NO"</th></tr>
<tr><th>Signal present</th><td class="ok">✅ Hit</td><td class="bad">❌ Miss</td></tr>
<tr><th>Signal absent</th><td class="bad">❌ False alarm</td><td class="ok">✅ Correct rejection</td></tr></table>
<b>Fire alarm example:</b> alarm + real fire = <b>Hit</b>; alarm + no fire = <b>False alarm</b>; fire + no alarm = <b>Miss</b>; no fire + no alarm = <b>Correct rejection</b>.`,
      example: "Waiting for a phone call at night: you think it rang but it didn't, so that's a false alarm (phantom vibration syndrome!)." },
    { h: "Vision: what and where",
      body: `Vision has two main purposes:
<ol><li><b>Object recognition ("WHAT")</b>: linking an image to what we know, even though objects vary hugely (faces in different lighting or angles, letters in different fonts or handwriting, bodies in different poses).</li>
<li><b>Navigation ("WHERE")</b>: moving through space and tracking movement of our eyes, head, body and objects.</li></ol>` },
    { h: "Rods and cones",
      body: `<table class="mini"><tr><th>Rods 🌙</th><th>Cones ☀️</th></tr>
<tr><td>Detect black, white and grey</td><td>Detect <b>colour</b> and <b>fine detail</b></td></tr>
<tr><td><b>Peripheral and twilight</b> (dim-light) vision</td><td>Work in <b>daylight</b> or well-lit conditions</td></tr>
<tr><td>Spread around the edges of the retina</td><td>Concentrated near the <b>centre</b> of the retina (fovea)</td></tr></table>`,
      example: "At night you can't see colours well and see faint stars better 'out of the corner of your eye', because that's where the rods are." },
    { h: "Colour vision: trichromatic theory",
      body: `<b>Young–Helmholtz trichromatic (three-colour) theory:</b> the retina has <b>three types of colour receptors (cones)</b>, most sensitive to <b>red, green and blue</b>. Combining their signals produces <b>every colour</b> we see, just like the RGB pixels on your phone screen. Colour blindness happens when one cone type is missing or weak.` },
    { h: "Parallel processing and visual information processing",
      body: `The brain processes <b>many aspects of a scene at the same time</b> (colour, motion, form and depth) using separate pathways, then combines them. Specialised <b>feature detectors</b> in the visual cortex respond to edges, lines and angles. This is much faster than processing one feature at a time.<br><br><b>Reading: "A blind man who learned to see"</b>. Mike May lost his sight as a child and had it surgically restored as an adult. His eyes worked, but he struggled to recognise faces and judge depth. <b>Lesson: perception is learned.</b> Seeing requires the brain, not just the eyes.` }
  ],
  keyTerms: [
    ["Sensation","Receptors and nervous system receiving and representing stimulus energy."],
    ["Perception","Selecting, organizing and interpreting sensory information."],
    ["Vestibular sense","Balance and eye movement (inner ear)."],
    ["Proprioception","Sense of body position and movement without looking."],
    ["Selective attention","Focusing on what's important and filtering out what's irrelevant; influenced by motivation."],
    ["Perceptual expectancy","Perceiving based on past experience, culture and biology."],
    ["Absolute threshold","Minimum stimulus detected 50% of the time."],
    ["Difference threshold (JND)","Smallest detectable difference between two stimuli."],
    ["Sensory adaptation","Reduced sensitivity after constant stimulation."],
    ["Signal detection theory","Detection depends on the stimulus plus expectations and motivation (hit, miss, false alarm, correct rejection)."],
    ["Rods","Black/white/grey; peripheral and night vision."],
    ["Cones","Colour and detail; daylight; centre of the retina."],
    ["Trichromatic theory","Young–Helmholtz: red, green and blue cones combine to make all colours."],
    ["Parallel processing","Processing many aspects (colour, motion, form, depth) simultaneously."],
    ["Bottom-up processing","Building perception from raw sensory data."],
    ["Top-down processing","Interpreting using knowledge and expectations."]
  ],
  current: [
    "<b>Phantom vibration syndrome</b>: most smartphone users report feeling their phone buzz when it didn't. This is a modern <b>false alarm</b> in signal detection theory, caused by expectation.",
    "<b>VR headsets</b> trick perception (depth, motion) and can cause motion sickness when the <b>vestibular sense</b> disagrees with vision.",
    "AI image recognition (e.g., face unlock) tries to copy the brain's 'what' pathway, and the problem of recognising faces in different lighting is the same one our visual system solves."
  ],
  essayTip: "Reflective questions here love daily-life examples: sensory adaptation (getting used to traffic noise in Dhaka), selective attention in class, SDT with phantom phone vibrations. Always <b>define the term first, then give your example</b>."
},

/* ───────────────────────── 5. CONSCIOUSNESS ───────────────────────── */
{
  id: "consciousness", num: 5, lecture: "Lecture 5", title: "Consciousness & Attention", icon: "🌙", color: "#6366f1",
  oneLiner: "Consciousness is awareness of yourself and your surroundings; attention is the gatekeeper that decides what enters it, and sleep is a different, active state of consciousness.",
  sections: [
    { h: "What is consciousness?",
      body: `<b>Consciousness</b> is the state of being <b>aware of one's own existence, thoughts, surroundings and sensations</b>.` },
    { h: "What is attention?",
      body: `<b>William James (1890):</b> <i>"It is the taking possession by the mind, in clear and vivid form, of one out of what seem several simultaneous objects or trains of thought… It implies <b>withdrawal from some things in order to deal with others</b>."</i><br><br>In simple words, attention means <b>focusing on one thing by ignoring others</b>.` },
    { h: "How attention and consciousness connect",
      body: `<ul><li><b>Interdependence:</b> attention is usually needed to bring something into conscious awareness. Without attention, things go <b>unnoticed</b>.</li><li>Attention is the <b>gatekeeper to consciousness</b>: it filters relevant information from the environment.</li></ul>` },
    { h: "Limits of attention",
      body: `Attention is <b>very limited</b>: basically <b>one thing at a time</b>, so we <b>miss a lot</b>.<br><br>
<b>The class video (selective attention test / "invisible gorilla", Simons & Chabris, 1999):</b> viewers count basketball passes, and about half completely miss a person in a gorilla suit walking through the scene. This is called <b>inattentional blindness</b>.<br><br>
<b>Multitasking is a myth:</b> the brain actually <i>switches</i> rapidly between tasks, which costs time and causes errors.`,
      example: "Texting while driving: your eyes are on the road but your attention isn't, so you can 'look' at a pedestrian and not see them." },
    { h: "Freud's levels of the mind (iceberg model) 🧊",
      body: `<ul><li><b>Conscious</b>: the "tip of the iceberg". Thoughts and feelings you're aware of <i>right now</i>.</li>
<li><b>Preconscious</b>: not on your mind now but <b>easily recalled</b> (your home address, what you ate yesterday).</li>
<li><b>Unconscious</b>: the <b>largest part</b>, hidden "under water". Repressed memories, instincts and drives that <b>influence behavior without you knowing</b>.</li></ul>`,
      example: "A 'Freudian slip', calling your teacher 'Mom', was thought to reveal unconscious thoughts." },
    { h: "Sleep: are you 'dead' while sleeping? No!",
      body: `<b>Sleep</b> is a natural, periodic state marked by the <b>absence of awareness of the surrounding environment</b>. But the brain is <b>active</b>:
<ul><li>The <b>perceptual window is not completely shut</b></li><li>The <b>auditory cortex still responds to sounds</b>. That's why your name or your baby crying can wake you, but traffic doesn't.</li></ul>` },
    { h: "Stages of sleep ⭐",
      body: `<b>NREM (non-REM) sleep</b> covers N1–N3 (about 75% of sleep). <b>REM sleep</b> is about 25%.
<table class="mini"><tr><th>Stage</th><th>% of sleep</th><th>Key facts</th></tr>
<tr><td><b>N1</b>: light sleep</td><td>5%</td><td>Lightest stage, lasts 1–5 min, muscle tone present, regular breathing</td></tr>
<tr><td><b>N2</b>: deeper sleep</td><td><b>45%</b> (most)</td><td>Heart rate and body temperature drop; helps <b>memory</b></td></tr>
<tr><td><b>N3</b>: deepest (slow-wave / delta)</td><td>25%</td><td><b>Hardest to wake from</b>; <b>sleep inertia</b> (grogginess for 30–60 min); body <b>repairs tissue, builds bone and muscle, strengthens immunity</b>; <b>sleepwalking, night terrors and bedwetting</b> happen here; decreases with age</td></tr>
<tr><td><b>REM</b></td><td>25%</td><td>Brain waves <b>like being awake</b>; <b>dreaming</b>; irregular breathing; not restful; first REM about <b>90 min</b> after falling asleep (about 10 min long), later ones up to 1 hour; we usually wake naturally from REM</td></tr></table>` },
    { h: "The sleep cycle",
      body: `<ul><li>One full cycle (N1 → N2 → N3 → N2 → REM) takes about <b>90–110 minutes</b></li><li>A typical night has <b>4–5 cycles</b></li><li>About <b>75%</b> of sleep is NREM, with most of it in <b>N2</b></li><li>Early in the night there is more N3 (deep sleep); later there is more REM</li></ul>`,
      example: "If you wake up feeling terrible even after 'enough' sleep, your alarm may have gone off during N3 (sleep inertia). Sleep apps time alarms to the end of a cycle." },
    { h: "Why do we sleep?",
      body: `🛡️ <b>Protection</b> (kept us safe at night in evolution) • 🤒 <b>Recovery from illness</b> • 🧠 <b>Making memories</b> (consolidation) • 💡 <b>Creative thinking</b> • 📈 <b>Growth</b> (growth hormone is released in deep sleep)` },
    { h: "Sleep disorders",
      table: [["Disorder","What it is"],
        ["Insomnia","Trouble falling asleep or staying asleep (most common)"],
        ["Sleep apnea","Breathing <b>stops and restarts</b> many times during sleep, so the body gets less oxygen (often with loud snoring)"],
        ["Restless leg syndrome (RLS)","A very strong urge to move the legs"],
        ["Hypersomnia","Excessive sleepiness that affects functioning and performance"],
        ["Circadian rhythm disorders","The body's internal clock is out of sync with the environment (jet lag, shift work)"]] },
    { h: "Class activity: sleep disturbance and healthy sleep",
      body: `<b>4 causes of sleep disturbance:</b> screens and blue light before bed • stress and anxiety (exams!) • caffeine, energy drinks or late heavy meals • irregular schedule, noise or light in the room.<br>
<b>4 healthy sleep habits:</b> a fixed sleep and wake time (even on weekends) • no screens 30–60 min before bed • a dark, cool, quiet room • exercise during the day and avoid caffeine after afternoon.` }
  ],
  keyTerms: [
    ["Consciousness","Awareness of one's own existence, thoughts, surroundings and sensations."],
    ["Attention","Focusing on one thing by withdrawing from others (William James, 1890)."],
    ["Inattentional blindness","Failing to see visible objects when attention is elsewhere (invisible gorilla)."],
    ["Conscious (Freud)","What you're aware of right now: the tip of the iceberg."],
    ["Preconscious","Not currently in awareness but easily recalled."],
    ["Unconscious","Repressed memories, instincts and drives that influence behavior unknowingly."],
    ["NREM sleep","Stages N1–N3; about 75% of sleep."],
    ["N2","Deeper sleep, 45%: heart rate and temperature drop; aids memory."],
    ["N3 / slow-wave sleep","Deepest sleep: tissue repair, immunity; sleepwalking and night terrors."],
    ["REM sleep","Dreaming; awake-like brain waves; about 25%; first at ~90 min."],
    ["Sleep inertia","Grogginess after waking from N3, lasting 30–60 min."],
    ["Sleep cycle","90–110 minutes; 4–5 per night."],
    ["Insomnia","Difficulty falling or staying asleep."],
    ["Sleep apnea","Breathing repeatedly stops and starts during sleep."],
    ["Circadian rhythm","The body's roughly 24-hour internal clock."]
  ],
  current: [
    "<b>Blue light and screens</b>: using phones late at night suppresses <b>melatonin</b> (the sleep hormone) and delays sleep. Late-night scrolling is one of the main causes of poor sleep in students.",
    "<b>The 'brain drain' study</b> (Ward et al., 2017): just having your smartphone <i>on the desk</i>, even face-down and silent, reduced students' available attention and working memory.",
    "<b>Short-video apps</b> (TikTok, Reels) are widely discussed for fragmenting attention, which links to William James's idea that attention means withdrawing from other things."
  ],
  essayTip: "Sleep questions are perfect for reflection: describe your own sleep habits during exams, connect them to N3/REM functions (memory and repair), and suggest 4 healthy habits. For attention, use the invisible gorilla and phone multitasking."
},

/* ───────────────────────── 6. MEMORY ───────────────────────── */
{
  id: "memory", num: 6, lecture: "Lecture 6", title: "Memory", icon: "💾", color: "#10b981",
  oneLiner: "Memory is how we encode, store and retrieve information. How deeply and in what context we learn decides what we remember and what we forget.",
  sections: [
    { h: "Big questions",
      body: `Why do we <b>remember</b> what we experience? Why do we <b>forget</b>? Memory isn't a video recording. It's <b>reconstructed</b> each time, using both what we experienced and what we already know.` },
    { h: "Bottom-up and top-down influences on memory",
      body: `<ul><li><b>Bottom-up</b>: the <b>perceptual experience</b>, what we actually saw and heard.</li><li><b>Top-down</b>: <b>prior knowledge, concepts, expectations</b> and later experience. This grows over time, which is why memories can change.</li></ul>` },
    { h: "Encoding → Storage → Retrieval ⭐",
      body: `<ol><li><b>Encoding (input)</b>: converting information into a form the brain can store. <i>Example: reading a phone number and mentally noting it.</i></li>
<li><b>Storage (retention)</b>: keeping the encoded information over time. <i>Example: remembering multiplication tables or classmates' names.</i></li>
<li><b>Retrieval (output)</b>: getting the information back when needed. <i>Example: answering a test question.</i></li></ol>`,
      example: "Like a computer: typing a document (encoding), saving it (storage) and opening it later (retrieval). Forgetting can happen at any of the three steps." },
    { h: "The three-stage model (Atkinson–Shiffrin)",
      body: `<b>Sensory memory</b> → (attention) → <b>Short-term memory</b> → (rehearsal / encoding) → <b>Long-term memory</b>
<table class="mini"><tr><th>Stage</th><th>Duration</th><th>Capacity</th></tr>
<tr><td>Sensory memory</td><td>Less than 1 s (visual) to 2–3 s (sound)</td><td>Large, but fades fast</td></tr>
<tr><td>Short-term memory (STM)</td><td>About 15–30 s without rehearsal</td><td>About <b>7 ± 2</b> items</td></tr>
<tr><td>Long-term memory (LTM)</td><td>Potentially a lifetime</td><td>Practically unlimited</td></tr></table>
<b>Rehearsal</b> (repeating) keeps information in STM and helps move it to LTM.` },
    { h: "Types of long-term memory",
      body: `<ul><li><b>Explicit (declarative)</b>: memories you can consciously "declare":
<ul><li><b>Episodic</b>: personal <b>events and experiences</b> ("my 18th birthday party")</li>
<li><b>Semantic</b>: <b>facts and general knowledge</b> ("Dhaka is the capital of Bangladesh")</li></ul></li>
<li><b>Implicit (procedural / non-declarative)</b>: <b>motor skills, habits and classically conditioned reflexes</b>. You know <i>how</i> without thinking ("riding a bicycle", "typing").</li></ul>` },
    { h: "Class demos: organisation helps memory",
      body: `<ul><li>"G D C E I A H B F" is hard. "A B C D E F G H I" is easy: <b>same letters, but in an order you already know</b>.</li>
<li>A random word list (LEAF, PAPER, SEAT, TIRE…) is hard to remember, but the same words in a <b>meaningful sentence or story</b> are much easier.</li>
<li>"WHILE I WAS WALKING THROUGH THE WOODS A RABBIT RAN ACROSS MY PATH" is easy because it's <b>meaningful</b>, even though it has many words.</li>
<li>A long job and household word list was remembered <b>better when grouped into categories</b> (Skilled: plumber, electrician; Food: purchase, cook, serve…). This is semantic organisation.</li></ul>` },
    { h: "Primacy and recency effects (serial position)",
      body: `When you learn a list, you remember the <b>first items</b> and the <b>last items</b> best, and you forget the middle.
<ul><li><b>Primacy effect</b> → first items have had time to be rehearsed into <b>long-term memory</b></li>
<li><b>Recency effect</b> → last items are still in <b>short-term memory</b></li></ul>
<i>(Glanzer & Cunitz, 1966)</i>`,
      example: "After a long lecture, you remember how it started and the final slides, but the middle is blurry. Study tip: review the middle topics more!" },
    { h: "Ebbinghaus' forgetting curve 📉",
      body: `<b>Hermann Ebbinghaus</b> memorised nonsense syllables and tested himself. He found we forget <b>very quickly at first</b> (a big drop within 20 minutes to 1 day), and then forgetting <b>levels off</b>. What's left after a few days tends to stay.<br><br>
<b>Lesson:</b> use <b>spaced repetition</b>. Review after 1 day, 3 days, then 1 week. Cramming the night before fades fast.`,
      chart: true },
    { h: "Deep vs. shallow encoding (levels of processing)",
      body: `<ul><li><b>Shallow encoding</b>: focusing on surface features (Is the word in CAPITALS? What does it look like or sound like?), so memory is <b>weaker</b>.</li><li><b>Deep encoding</b>: focusing on <b>meaning</b> (Is it a living thing? How does it relate to my life?), so memory is <b>much stronger</b>.</li></ul>
<b>Class demo:</b> people remembered the word list better when they judged <b>"living vs. non-living"</b> (meaning) than when they looked at upper and lower case (appearance).`,
      example: "Reading notes over and over = shallow. Explaining the concept to a friend in your own words with a personal example = deep. (This website's essay practice forces deep encoding!)" },
    { h: "Context matters: context-dependent memory",
      body: `<b>Godden & Baddeley (1975):</b> scuba divers learned word lists <b>underwater or on land</b>. Words learned underwater were best recalled underwater, and words learned on land were best recalled on land.<br><b>Lesson:</b> recall is better when the <b>context at retrieval matches the context at learning</b>.`,
      example: "You walk into the kitchen and forget why, then walk back to your room and remember. Study tip: practise in exam-like conditions (quiet desk, timed)." },
    { h: "Why do we forget?",
      body: `<ul><li><b>Decay</b> (passive forgetting): memories fade over time if not used.</li>
<li><b>Interference</b>: other memories get in the way:
<ul><li><b>Proactive interference</b>: <b>old</b> learning disrupts <b>new</b> learning (it works <b>forward</b>). <i>You keep writing last year's date in January.</i></li>
<li><b>Retroactive interference</b>: <b>new</b> learning disrupts <b>old</b> memories (it works <b>backward</b>, overwriting). <i>After learning your new phone number, you can't recall the old one.</i></li></ul></li></ul>`,
      example: "Trick: <b>P</b>roactive = <b>P</b>ast interferes with present; <b>R</b>etroactive = <b>R</b>ecent interferes with old." },
    { h: "Flashbulb memories ⚡",
      body: `<b>Vivid, detailed memories of emotionally significant or surprising events</b>, such as learning about a disaster or major news. <b>Emotion (surprise and arousal)</b> strengthens memory (the amygdala boosts the hippocampus).<br>People remember the <b>place</b>, <b>ongoing activity</b>, <b>source of the news</b>, <b>own feelings</b>, <b>emotions in others</b> and <b>aftermath</b>.<br><i>Note: flashbulb memories <b>feel</b> very accurate, but research shows they can still be distorted over time. We're just very confident about them.</i>`,
      example: "Where were you when you heard COVID lockdowns were starting in March 2020? Most people remember exactly." }
  ],
  keyTerms: [
    ["Encoding","Converting information into a storable form."],
    ["Storage","Keeping encoded information over time."],
    ["Retrieval","Accessing stored information when needed."],
    ["Sensory memory","Brief (<1–3 s) store of raw sensory input."],
    ["Short-term memory","About 15–30 s; about 7 ± 2 items; kept active by rehearsal."],
    ["Long-term memory","Relatively permanent, large-capacity store."],
    ["Rehearsal","Repeating information to keep it in STM and transfer it to LTM."],
    ["Episodic memory","Memory of personal events and experiences."],
    ["Semantic memory","Memory of facts and general knowledge."],
    ["Procedural memory","Implicit memory for skills and habits."],
    ["Primacy effect","Better recall of first items (they reached LTM)."],
    ["Recency effect","Better recall of last items (still in STM)."],
    ["Forgetting curve","Ebbinghaus: rapid forgetting at first, then leveling off."],
    ["Deep encoding","Processing meaning, which gives stronger memory."],
    ["Shallow encoding","Processing surface features, which gives weaker memory."],
    ["Context-dependent memory","Better recall when the retrieval context matches learning (divers study)."],
    ["Proactive interference","Old information disrupts learning new information."],
    ["Retroactive interference","New information disrupts recall of old information."],
    ["Flashbulb memory","Vivid memory of an emotional, surprising event."],
    ["Decay","Passive fading of memories over time."]
  ],
  current: [
    "<b>The 'Google effect' / digital amnesia</b> (Sparrow et al., 2011): people are less likely to remember information they know they can look up later. We remember <i>where</i> to find it instead.",
    "<b>AI tools and memory:</b> recent studies suggest that letting AI write essays can reduce how much students remember of their own work, because they skip deep encoding.",
    "<b>Spaced-repetition apps</b> (like Anki, or the flashcards on this site) use Ebbinghaus's forgetting curve directly to schedule reviews."
  ],
  essayTip: "Describe <b>your own study technique</b> and evaluate it with memory concepts: deep vs. shallow encoding, the forgetting curve (spaced vs. cramming), context-dependent memory and primacy/recency. Add a flashbulb memory from your life."
},

/* ───────────────────────── 7. LEARNING ───────────────────────── */
{
  id: "learning", num: 7, lecture: "Lecture 7", title: "Learning", icon: "🔔", color: "#ec4899",
  oneLiner: "Learning is a relatively lasting change in behavior from experience, through association (classical), consequences (operant) or watching others (observational).",
  sections: [
    { h: "What is learning?",
      body: `<ul><li>How <b>behavior changes within an individual's lifespan</b></li><li><b>Everything we know that isn't genetically given</b></li><li>Using <b>past experience to predict the future</b></li><li>Giving the world <b>meaning</b></li></ul>
<b>Three main types:</b> Classical conditioning • Operant conditioning • Observational learning (plus latent learning).`,
      example: "Think: what can you do now that you couldn't as a baby? Walking, speaking Bangla and English, using a phone. All learned!" },
    { h: "Classical conditioning: learning by association 🐕",
      body: `<b>Ivan Pavlov (1849–1936)</b>, a Russian physiologist studying digestion in dogs, noticed the dogs <b>salivated before food arrived</b>, just from hearing the footsteps of the person bringing it. This accident led to the discovery of classical conditioning.<br><br>
<b>Learning happens when a neutral stimulus is repeatedly paired with a stimulus that naturally causes a response.</b>
<table class="mini"><tr><th>Term</th><th>Pavlov's dog</th><th>Meaning</th></tr>
<tr><td><b>UCS</b>: unconditioned stimulus</td><td>Food</td><td>Naturally triggers a response (no learning needed)</td></tr>
<tr><td><b>UCR</b>: unconditioned response</td><td>Salivating to food</td><td>Natural, automatic reaction</td></tr>
<tr><td><b>NS</b>: neutral stimulus</td><td>Bell (before learning)</td><td>Causes no response at first</td></tr>
<tr><td><b>CS</b>: conditioned stimulus</td><td>Bell (after pairing)</td><td>The formerly neutral stimulus, now triggers a response</td></tr>
<tr><td><b>CR</b>: conditioned response</td><td>Salivating to the bell</td><td>The learned response</td></tr></table>
<b>Before:</b> Bell → nothing. <b>During:</b> Bell + Food → Salivate. <b>After:</b> Bell → Salivate! A new association has formed.`,
      example: "Flu shot: needle pain (UCS) → crying (UCR). After a few shots, just <i>seeing</i> the needle (CS) → crying (CR). Another one: your phone's notification sound (CS) makes you feel excited (CR) before you even look." },
    { h: "Little Albert experiment (Watson & Rayner, 1920)",
      body: `<b>John B. Watson</b> conditioned a 9-month-old baby, "Little Albert," to fear a <b>white rat</b>. Albert originally liked the rat (NS). Each time he touched it, a <b>loud scary noise</b> (UCS) made him cry (UCR). Soon <b>the rat alone</b> (CS) made him cry (CR). His fear even <b>generalized</b> to other furry things (a rabbit, a fur coat).<br><b>Lessons:</b> emotions and <b>phobias can be learned</b> through classical conditioning, and the experiment is considered <b>highly unethical</b> today (no protection from harm, no de-conditioning).` },
    { h: "Operant (instrumental) conditioning: learning from consequences",
      body: `<b>E.L. Thorndike (1898):</b> learning by <b>rewards and punishments</b>. His cats learned to escape puzzle boxes faster over time. <b>Law of Effect:</b>
<ul><li>Reward → behavior <b>strengthened</b></li><li>No reward → behavior <b>weakened</b></li><li>Punishment → behavior <b>very weakened</b></li></ul>
<b>B.F. Skinner (1904–1990)</b> studied how the <b>consequences of responses</b> shape behavior, using the "Skinner box" (a rat presses a lever to get food).` },
    { h: "Reinforcement vs. punishment ⭐ (the 2×2 table)",
      body: `<b>Positive</b> = <b>ADD</b> something (+) • <b>Negative</b> = <b>REMOVE</b> something (−)<br><b>Reinforcement</b> = behavior <b>INCREASES</b> • <b>Punishment</b> = behavior <b>DECREASES</b>
<table class="mini grid2"><tr><th></th><th style="background:var(--okbg)">Reinforcement ↑</th><th style="background:var(--badbg)">Punishment ↓</th></tr>
<tr><th>Positive (+ add)</th><td><b>Add something pleasant</b><br>Good grade → praise from parents, so you study more</td><td><b>Add something unpleasant</b><br>Late to class → teacher scolds you, so you're late less</td></tr>
<tr><th>Negative (− remove)</th><td><b>Remove something unpleasant</b><br>Take a painkiller → headache goes away, so you take it again next time. Fasten your seatbelt → the beeping stops.</td><td><b>Remove something pleasant</b><br>Break curfew → parents take away your phone, so you break curfew less</td></tr></table>
⚠️ <b>Common mistake:</b> negative reinforcement is <b>NOT</b> punishment. It <b>increases</b> behavior by letting you <b>escape</b> something bad.`,
      example: "Doing homework early to stop your mom nagging is negative reinforcement (removing the nagging increases homework-doing)." },
    { h: "Observational learning (Bandura) 👀",
      body: `Learning by <b>watching others (models)</b> and imitating them. No direct reward is needed. <b>Albert Bandura's Bobo doll study (1961):</b> children who watched an adult hit a Bobo doll were much more likely to act aggressively toward it themselves.<br><br>
<b>4-step process:</b>
<ol><li><b>Attention</b>: you focus on the model's behavior</li><li><b>Retention</b>: you remember the behavior</li><li><b>Reproduction</b> (production): you are physically able to perform it</li><li><b>Motivation</b>: you have a reason to do it (the behavior is useful or rewarded)</li></ol>
Then the observer acquires and performs the behavior.`,
      example: "Learning a recipe from a YouTube video: you watch (attention), remember the steps (retention), have the cooking skills (reproduction) and want to eat it (motivation). Influencer marketing works the same way." },
    { h: "Latent learning (Tolman)",
      body: `Learning that happens <b>without immediate reinforcement</b> and is <b>not shown until there's a reason</b> to use it. <b>Edward Tolman's</b> rats explored mazes without rewards, but when food was later added, they quickly ran the fastest route. They had formed a <b>cognitive map</b>.<br><br><b>Slide example:</b> a student walks around a new campus every day without trying to memorise routes. When a friend asks for directions to the library, the student guides them easily. The knowledge was there all along.`,
      example: "You've been a passenger on the same route to university for years. The first time you drive it yourself, you already know the way." }
  ],
  keyTerms: [
    ["Learning","A relatively lasting change in behavior or knowledge due to experience."],
    ["Classical conditioning","Learning by associating a neutral stimulus with a natural stimulus (Pavlov)."],
    ["Unconditioned stimulus (UCS)","Naturally triggers a response (food)."],
    ["Unconditioned response (UCR)","Natural response to the UCS (salivating to food)."],
    ["Neutral stimulus (NS)","Causes no response before conditioning (bell)."],
    ["Conditioned stimulus (CS)","A formerly neutral stimulus that now triggers a response (bell)."],
    ["Conditioned response (CR)","Learned response to the CS (salivating to the bell)."],
    ["Little Albert","Watson's study conditioning fear of a white rat; showed phobias can be learned; unethical."],
    ["Operant conditioning","Learning through consequences: rewards and punishments (Thorndike, Skinner)."],
    ["Law of Effect","Thorndike: rewarded behaviors are strengthened, punished ones weakened."],
    ["Positive reinforcement","Adding something pleasant to increase behavior."],
    ["Negative reinforcement","Removing something unpleasant to increase behavior."],
    ["Positive punishment","Adding something unpleasant to decrease behavior."],
    ["Negative punishment","Removing something pleasant to decrease behavior."],
    ["Observational learning","Learning by watching models: attention, retention, reproduction, motivation (Bandura)."],
    ["Latent learning","Learning without reinforcement that appears only when needed (Tolman)."]
  ],
  current: [
    "<b>Social media design</b> uses operant conditioning: likes and notifications arrive unpredictably (a <b>variable-ratio reinforcement</b> schedule, like a slot machine), which makes checking your phone very hard to stop.",
    "<b>Observational learning online</b>: children and teens copy behaviors from YouTubers and TikTok influencers, from viral challenges to study-with-me videos. Bandura's theory explains why influencer marketing works.",
    "<b>Exposure therapy</b> for phobias reverses classical conditioning (extinction) and is one of the most effective treatments for anxiety disorders."
  ],
  essayTip: "Give one personal example for <b>each</b> learning type. Label the UCS/UCR/CS/CR explicitly for classical conditioning, and clearly say <i>positive/negative reinforcement/punishment</i> for operant. Examiners reward correct labelling."
}
];

/* ───────────── QUIZ BANK ───────────── */
// [question, [options], correctIndex, explanation]
const QUIZ = {
intro: [
 ["The word 'psychology' comes from Greek 'psyche' and 'logia', meaning:", ["Brain and behavior","Soul/mind and study","Mind and medicine","Life and logic"],1,"Psyche = soul/mind; logia = study or research."],
 ["Who opened the first psychology laboratory at Leipzig, Germany?", ["Sigmund Freud","B.F. Skinner","Wilhelm Wundt","Aristotle"],2,"Wundt's lab in Leipzig marks psychology becoming its own science."],
 ["From 1920–1960, psychology was defined as the 'scientific study of observable behavior', pioneered by:", ["Wundt and Freud","Watson and Skinner","Pavlov and Broca","Aristotle and Plato"],1,"Behaviorists John B. Watson and B.F. Skinner focused only on observable behavior."],
 ["The Stroop effect shows:", ["Long-term memory is unlimited","Automatic processing (reading) interferes with controlled processing (naming colours)","We have five senses","Sleep improves memory"],1,"Reading is automatic, so it slows down the controlled task of naming the ink colour."],
 ["Most people read 'PARIS IN THE THE SPRING' without noticing the extra 'THE'. This shows:", ["Sensory adaptation","Top-down processing / expectation","Retroactive interference","Absolute threshold"],1,"Your brain reads what it expects to see."],
 ["Which subfield deals with the study, diagnosis and treatment of psychological disorders?", ["Counseling","Clinical","Cognitive","Environmental"],1,"Clinical psychology focuses on disorders."],
 ["A psychologist studying how employee motivation affects productivity belongs to:", ["Industrial/Organizational psychology","Health psychology","School psychology","Developmental psychology"],0,"I/O psychology is about the workplace."],
 ["Which subfield examines how people grow and change from conception to death?", ["Social","Developmental","Experimental","Sport"],1,"Developmental psychology studies lifespan change."],
 ["Health psychology explores:", ["How people interact with their physical environment","The relationship between psychological factors and physical illness","Teaching methods","Group behavior"],1,"E.g., how stress affects the immune system."],
 ["The ancient Greek philosopher who theorised about learning, memory and personality before 300 BCE was:", ["Aristotle","Socrates","Wundt","Pavlov"],0,"Aristotle (384–322 BCE)."]
],
research: [
 ["Students who sleep less report more stress. The best conclusion is:", ["Less sleep causes stress","Stress causes less sleep","Sleep and stress are correlated, but causation is unknown","There is no relationship"],2,"Correlation ≠ causation; a third variable like workload may cause both."],
 ["In a study on whether caffeine improves test scores, the test score is the:", ["Independent variable","Dependent variable","Control variable","Hypothesis"],1,"The DV is what's measured; caffeine is the IV."],
 ["'There is no significant relationship between stress and memory' is a(n):", ["Alternative hypothesis","Null hypothesis","Theory","Conclusion"],1,"H₀ predicts no effect or relationship."],
 ["Only one research method can establish cause and effect. Which?", ["Correlational","Case study","Experimental","Descriptive survey"],2,"Experiments manipulate an IV while controlling other factors."],
 ["Following the same group of children for 10 years is:", ["Cross-sectional research","Longitudinal research","Action research","Case study"],1,"Same participants over a long time = longitudinal."],
 ["Comparing stress levels of teenagers and adults at the same time is:", ["Longitudinal","Cross-sectional","Qualitative","Applied"],1,"Different age groups at one time = cross-sectional."],
 ["Students told their rats were 'maze-bright' got better results even though all rats were the same. This shows:", ["Confirmation bias","Experimenter effects","Random assignment","Sensory adaptation"],1,"The experimenters' expectations changed the outcome."],
 ["Participants kept adding random digits for hours just because they were in an experiment. This illustrates:", ["Demand characteristics","Latent learning","Placebo effect","Primacy effect"],0,"People behave as they think the researcher wants."],
 ["Only noticing news that supports your existing beliefs is:", ["Critical thinking","Confirmation bias","Falsifiability","Reflective skepticism"],1,"Seeking confirming evidence and ignoring contradicting evidence."],
 ["A scientific claim must be falsifiable. This means:", ["It is already proven true","It can be tested and potentially proven wrong","It is based on opinion","It uses numbers"],1,"If no evidence could ever disprove it, it isn't scientific."],
 ["Interviewing trauma survivors about their coping experiences is:", ["Quantitative research","Qualitative research","Experimental research","Cross-sectional research"],1,"Qualitative research explores experiences and meanings."],
 ["According to Brookfield, what is central to critical thinking?", ["Memorising facts","Identifying and challenging assumptions","Agreeing with experts","Using statistics"],1,"Challenging assumptions leads to reflective skepticism."]
],
biology: [
 ["Which part of the brain controls balance and coordinated movement?", ["Cerebrum","Cerebellum","Brainstem","Hippocampus"],1,"Cerebellum = 'little brain', for balance and movement."],
 ["Breathing, heartbeat and digestion are controlled by the:", ["Frontal lobe","Brainstem","Amygdala","Occipital lobe"],1,"The brainstem handles automatic survival functions."],
 ["You touch a hot stove. Which neurons carry the 'HOT!' signal to your spinal cord?", ["Motor neurons","Interneurons","Sensory neurons","Mirror neurons"],2,"Sensory neurons go from receptors to the CNS."],
 ["Which neurons carry signals from the CNS to your arm muscles to pull away?", ["Sensory","Motor","Interneurons","Glial cells"],1,"Motor neurons go from the CNS to muscles and glands."],
 ["Low levels of which neurotransmitter are linked to depression?", ["Dopamine","Serotonin","Endorphins","Adrenaline"],1,"Serotonin regulates mood, sleep and memory."],
 ["The 'runner's high' and natural pain relief come from:", ["Endorphins","Serotonin","GABA","Acetylcholine"],0,"Endorphins are natural painkillers."],
 ["In Siegel's hand model, the thumb tucked in the fist represents the:", ["Prefrontal cortex","Amygdala / limbic system","Brainstem","Cerebellum"],1,"The thumb is the emotional, fear-driven amygdala."],
 ["'Flipping your lid' means:", ["Falling asleep","Prefrontal cortex goes offline and the amygdala takes over","Learning a new skill","A seizure"],1,"Strong emotion stops rational thinking."],
 ["The 'rest and digest' system is the:", ["Sympathetic nervous system","Parasympathetic nervous system","Central nervous system","Somatic nervous system"],1,"Parasympathetic = calming brake."],
 ["Phineas Gage's case showed that the frontal lobe is important for:", ["Vision","Hearing","Personality and self-control","Balance"],2,"After his frontal lobe injury he became impulsive: 'no longer Gage'."],
 ["A patient understands speech but speaks in short telegraphic phrases ('Walk… dog'). Damage is likely in:", ["Broca's area","Wernicke's area","Occipital lobe","Cerebellum"],0,"Broca's aphasia: production impaired, comprehension intact."],
 ["The visual cortex is located in which lobe?", ["Frontal","Temporal","Parietal","Occipital"],3,"Occipital = back of the brain = vision."],
 ["Which structure is most important for forming new memories?", ["Amygdala","Hippocampus","Pituitary","Brainstem"],1,"Hippocampus = memory formation."]
],
sensation: [
 ["Your ears detect sound waves and send neural impulses to the brain. This is:", ["Perception","Sensation","Attention","Adaptation"],1,"Sensation is receiving stimulus energy."],
 ["Recognising that the sound is your friend's voice is:", ["Sensation","Perception","Transduction","Threshold"],1,"Perception means interpreting and giving meaning."],
 ["Touching your nose with your eyes closed uses:", ["Vestibular sense","Proprioception","Vision","Absolute threshold"],1,"Proprioception = sense of body position."],
 ["The minimum stimulus you can detect 50% of the time is the:", ["Difference threshold","Absolute threshold","JND","Signal"],1,"Absolute threshold."],
 ["Noticing that a bag weighs 1.1 kg instead of 1 kg relates to the:", ["Absolute threshold","Difference threshold (JND)","Sensory adaptation","Vestibular sense"],1,"JND = smallest detectable difference."],
 ["A chef no longer notices the heat of the frying oil. This is:", ["Selective attention","Sensory adaptation","Perceptual expectancy","False alarm"],1,"Constant stimulation reduces sensitivity."],
 ["The fire alarm rings but there is no fire. In signal detection theory this is a:", ["Hit","Miss","False alarm","Correct rejection"],2,"Signal absent + 'yes' = false alarm."],
 ["There is a fire but the alarm doesn't ring. This is a:", ["Hit","Miss","False alarm","Correct rejection"],1,"Signal present + 'no' = miss."],
 ["Which receptors work best in dim light and peripheral vision?", ["Cones","Rods","Feature detectors","Hair cells"],1,"Rods = black/white/grey, night vision."],
 ["The Young–Helmholtz theory says colour vision comes from receptors sensitive to:", ["Red, yellow, blue","Red, green, blue","Black and white","Cyan, magenta, yellow"],1,"Trichromatic = three cone types (RGB)."],
 ["Seeing hidden details in a painting only after someone explains it shows:", ["Perceptual expectancy","Sensory adaptation","Absolute threshold","Parallel processing"],0,"Past experience and information shape perception."],
 ["The brain processing colour, motion, form and depth all at once is:", ["Serial processing","Parallel processing","Bottom-up adaptation","Selective attention"],1,"Parallel processing."]
],
consciousness: [
 ["Consciousness is best defined as:", ["Being asleep","Awareness of one's own existence, thoughts, surroundings and sensations","Only paying attention","Memory storage"],1,"From Lecture 5."],
 ["William James said attention implies:", ["Doing many things at once","Withdrawal from some things in order to deal with others","Unconscious drives","Sleep"],1,"Focusing on one thing means ignoring others."],
 ["Missing a gorilla walking through a video while counting passes is:", ["Inattentional blindness","Sensory adaptation","Sleep inertia","Proactive interference"],0,"Attention is limited, so we miss what we don't attend to."],
 ["In Freud's model, your home address (not on your mind but easily recalled) is in the:", ["Conscious","Preconscious","Unconscious","Id"],1,"Preconscious = easily accessible."],
 ["Repressed memories and hidden drives are in the:", ["Conscious","Preconscious","Unconscious","Hippocampus"],2,"The unconscious is the largest, hidden part of the iceberg."],
 ["Which sleep stage takes up the MOST sleep time (about 45%)?", ["N1","N2","N3","REM"],1,"N2 makes up about 45%."],
 ["Sleepwalking, night terrors and tissue repair occur mostly in:", ["N1","N2","N3 (slow-wave sleep)","REM"],2,"N3 is the deepest stage."],
 ["Dreaming and awake-like brain waves happen in:", ["N1","N2","N3","REM"],3,"REM sleep."],
 ["Grogginess after being woken from deep sleep is called:", ["Insomnia","Sleep inertia","Hypersomnia","Sleep apnea"],1,"Sleep inertia can last 30–60 minutes."],
 ["A complete sleep cycle lasts about:", ["30 minutes","60 minutes","90–110 minutes","4 hours"],2,"With 4–5 cycles per night."],
 ["Breathing that repeatedly stops and restarts during sleep is:", ["Insomnia","Sleep apnea","Restless leg syndrome","Narcolepsy"],1,"Sleep apnea reduces oxygen."],
 ["Jet lag is an example of:", ["Hypersomnia","Circadian rhythm disorder","Sleep apnea","Restless leg syndrome"],1,"The internal clock is out of sync with the environment."]
],
memory: [
 ["The three memory processes in order are:", ["Storage, encoding, retrieval","Encoding, storage, retrieval","Retrieval, encoding, storage","Sensory, short-term, long-term"],1,"Input → retention → output."],
 ["Answering a test question uses:", ["Encoding","Storage","Retrieval","Rehearsal"],2,"Retrieval = getting information out."],
 ["Information moves from short-term to long-term memory mainly through:", ["Decay","Rehearsal / encoding","Interference","Sensory adaptation"],1,"Rehearsal helps transfer to LTM."],
 ["Remembering the last items on a list best is the:", ["Primacy effect","Recency effect","Flashbulb effect","Context effect"],1,"Recency: last items are still in STM."],
 ["The primacy effect is explained by items being in:", ["Sensory memory","Short-term memory","Long-term memory","Procedural memory"],2,"The first items had time to be rehearsed into LTM."],
 ["Ebbinghaus' forgetting curve shows:", ["We forget slowly at first, then fast","We forget fast at first, then it levels off","We never forget","Forgetting is constant"],1,"A big early drop, then it stabilises."],
 ["Thinking about whether a word is a 'living thing' leads to better recall than noticing its font. This is:", ["Shallow encoding","Deep encoding","Proactive interference","Decay"],1,"Processing meaning = deep encoding."],
 ["Divers recalled words best in the same place they learned them. This shows:", ["Context-dependent memory","Flashbulb memory","Retroactive interference","Primacy effect"],0,"Godden & Baddeley (1975)."],
 ["After learning Spanish, you struggle to recall the French you learned earlier. This is:", ["Proactive interference","Retroactive interference","Decay","Encoding failure"],1,"New learning interferes with old memories."],
 ["Your old locker code keeps popping up when you try to learn the new one. This is:", ["Proactive interference","Retroactive interference","Recency effect","Latent learning"],0,"Old learning interferes with new."],
 ["Remembering your 10th birthday party is ___ memory.", ["Semantic","Episodic","Procedural","Sensory"],1,"Episodic = personal events."],
 ["Knowing how to ride a bicycle is ___ memory.", ["Episodic","Semantic","Procedural (implicit)","Flashbulb"],2,"Motor skills = procedural."],
 ["A vivid memory of where you were when shocking news broke is a:", ["Flashbulb memory","Semantic memory","Procedural memory","Sensory memory"],0,"Emotion (surprise and arousal) strengthens it."]
],
learning: [
 ["In Pavlov's experiment, food is the:", ["Conditioned stimulus","Unconditioned stimulus","Neutral stimulus","Conditioned response"],1,"Food naturally causes salivation (UCS)."],
 ["After conditioning, the bell is the:", ["UCS","UCR","CS","NS"],2,"The once-neutral bell becomes the conditioned stimulus."],
 ["Salivating to the sound of the bell is the:", ["UCR","CR","UCS","CS"],1,"The learned response is the conditioned response."],
 ["A child cries at the sight of a needle after painful shots. The sight of the needle is the:", ["UCS","CS","UCR","CR"],1,"The needle was paired with pain, so it is now the CS."],
 ["The Little Albert experiment demonstrated that:", ["Fears can be learned through classical conditioning","Rewards increase behavior","Children imitate adults","Learning needs rewards"],0,"Watson conditioned fear of a white rat."],
 ["Thorndike's idea that rewarded behaviors are strengthened is the:", ["Law of Effect","Trichromatic theory","Latent learning","Primacy effect"],0,"Law of Effect, the basis of operant conditioning."],
 ["Your parents give you money for good grades and you study more. This is:", ["Positive reinforcement","Negative reinforcement","Positive punishment","Negative punishment"],0,"Adding something pleasant increases behavior."],
 ["You take a painkiller to get rid of a headache and you're more likely to do so again. This is:", ["Positive reinforcement","Negative reinforcement","Positive punishment","Negative punishment"],1,"Removing something unpleasant increases behavior."],
 ["Your phone is taken away for breaking curfew. This is:", ["Positive punishment","Negative punishment","Negative reinforcement","Extinction"],1,"Removing something pleasant decreases behavior."],
 ["Getting a speeding fine to reduce speeding is:", ["Positive punishment","Negative punishment","Positive reinforcement","Negative reinforcement"],0,"Adding something unpleasant decreases behavior."],
 ["The correct order of Bandura's observational learning steps is:", ["Motivation, attention, reproduction, retention","Attention, retention, reproduction, motivation","Retention, attention, motivation, reproduction","Attention, motivation, retention, reproduction"],1,"Attention → Retention → Reproduction → Motivation."],
 ["Knowing the campus route only when a friend asks for directions, without ever being rewarded, is:", ["Observational learning","Latent learning","Classical conditioning","Negative reinforcement"],1,"Latent learning appears only when needed."],
 ["Children copying aggressive behavior after watching an adult hit a Bobo doll shows:", ["Classical conditioning","Observational learning","Latent learning","Sensory adaptation"],1,"Bandura's Bobo doll study (1961)."]
]
};

/* ───────────── ESSAY PRACTICE (exam is reflective, 200–300 words) ───────────── */
const ESSAYS = [
 { ch:"intro", q:"What is psychology, and how has it developed as a science? Explain with reference to at least two subfields that are relevant to your life as a university student.",
   outline:["Define psychology (psyche + logia → scientific study of behavior and mental processes).","History: Aristotle (philosophy) → Wundt's lab in Leipzig (science) → Watson and Skinner (observable behavior).","Subfield 1, e.g. <b>Educational</b>: how you learn best, study techniques.","Subfield 2, e.g. <b>Counseling/Clinical</b>: exam stress, the university counseling service.","Current info: mental-health awareness among students; psychology and tech/social media.","Conclusion: psychology is a science that's useful in daily life."],
   sample:"Psychology comes from the Greek words <i>psyche</i> (soul) and <i>logia</i> (study), and today it is defined as the scientific study of behavior and mental processes. It began as philosophy: Aristotle wrote about memory and emotion long before experiments existed. It became a science when Wilhelm Wundt opened the first psychology laboratory at Leipzig, and in the 1920s–60s behaviorists like Watson and Skinner insisted that psychology measure only observable behavior. This shift from opinion to evidence is what makes psychology scientific.<br><br>As a university student, I see two subfields in my daily life. <b>Educational psychology</b> studies teaching and learning. For example, I used to re-read notes the night before exams, but educational research shows spaced practice and self-testing work much better, so I now use flashcards across the week. <b>Counseling psychology</b> helps people understand themselves and make positive changes. During midterms, many of my friends felt overwhelmed, and the counseling services at BRAC University gave them strategies for managing stress.<br><br>Today psychology is more relevant than ever: researchers study how social media affects anxiety and how students interact with AI tools. For me, psychology is not just a course but a scientific way to understand myself and others." },
 { ch:"intro", q:"Explain the Stroop effect. Describe a situation from your own life where automatic processing interfered with something you were trying to do.",
   outline:["Define the Stroop effect: delayed reaction time when naming ink colour vs. reading the word.","Explain automatic (reading) vs. controlled (colour naming) processing.","Personal example: typing your old password, saying the wrong name, driving your usual route when you meant to go elsewhere.","Link to 'PARIS IN THE THE SPRING' (top-down processing).","Conclusion: the brain prioritises well-practised habits."]},
 { ch:"research", q:"'Correlation does not mean causation.' Explain this statement with an example related to student life, and design a simple experiment that could test cause and effect.",
   outline:["Define correlation: two variables change together.","Example: social media use and anxiety, or sleep and stress (the slide example).","Three explanations: A→B, B→A, or a third variable C.","Design an experiment: IV (e.g., 1 week of no social media vs. normal use), DV (anxiety scale score), random assignment.","Write H₀ and H₁.","Mention ethics (informed consent) and possible biases (demand characteristics).","Conclusion: only experiments show causation; critical thinking matters online."],
   sample:"Correlation means two variables are related: when one changes, the other tends to change too. However, it does not prove that one causes the other. For example, research consistently finds that students who spend more time on social media report higher anxiety. It is tempting to conclude that social media causes anxiety, but there are other possibilities. Anxious students may use social media more to escape their worries (reverse causation), or a third variable, such as heavy academic pressure or loneliness, might increase both.<br><br>To test causation, I would design an experiment. I would recruit 60 students and <b>randomly assign</b> them to two groups. The <b>independent variable</b> would be social media use: one group deletes social apps for one week, and the control group continues as normal. The <b>dependent variable</b> would be anxiety, measured by a standard anxiety questionnaire at the end of the week. My <b>null hypothesis</b> would be 'There is no significant difference in anxiety between the groups,' and my <b>alternative hypothesis</b> would be 'Students who stop using social media will report significantly lower anxiety.'<br><br>I would take informed consent and keep the purpose partly hidden to reduce demand characteristics. In my own life, I've noticed I feel calmer on days I scroll less, but as a critical thinker I know my experience is only correlational. A controlled experiment is needed before claiming cause and effect." },
 { ch:"research", q:"What is confirmation bias? How might it affect both researchers and ordinary people today? Include the maze-bright/maze-dull study in your answer.",
   outline:["Define confirmation bias.","In research: experimenter effects, the Rosenthal rats study (identical rats; 'bright' ones did better).","Solutions: double-blind designs, falsifiability, critical thinking (Brookfield).","Everyday life: social-media algorithms and echo chambers, astrology, first impressions of people.","Personal example: a time you only looked for evidence that supported your opinion.","Conclusion: reflective skepticism."]},
 { ch:"biology", q:"Using Dan Siegel's hand model of the brain, explain what happens when someone 'flips their lid.' Describe a personal experience and how you could calm yourself down.",
   outline:["Describe the model: wrist = brainstem, thumb = amygdala, fingers = prefrontal cortex.","Flipping the lid: strong emotion → amygdala takes over → PFC offline → no rational thinking.","Amygdala → hypothalamus → sympathetic NS (fight/flight/freeze).","Personal example: an argument, exam panic or road rage.","Calming down: deep breaths activate the parasympathetic NS; name the emotion; take a break → the 'lid closes' again.","Mention felt safety, attachment and regulation; the teenage brain (PFC matures in the mid-20s)."],
   sample:"Dan Siegel's hand model is a simple way to understand how the brain handles emotion. If you make a fist with your thumb tucked inside, your wrist represents the <b>brainstem</b> (survival functions), your thumb represents the <b>amygdala</b>, the emotional 'fear center', and your fingers folded over the top represent the <b>prefrontal cortex</b>, the 'wise leader' responsible for logic, empathy and self-control. Normally the prefrontal cortex keeps the amygdala in check.<br><br>When we become extremely angry or frightened, we 'flip our lid': the fingers lift up, and the prefrontal cortex disconnects from the emotional brain. The amygdala signals the <b>hypothalamus</b>, which activates the <b>sympathetic nervous system</b>, raising our heart rate and preparing us to fight, flee or freeze. In this state we literally cannot think rationally.<br><br>I experienced this before a presentation last semester. When my slides wouldn't open, my heart raced, my mind went blank and I snapped at my groupmate, which I later regretted. Looking back, my amygdala had taken over. What helped was stepping outside and taking slow, deep breaths. This activates the <b>parasympathetic</b> 'rest and digest' system, allowing the prefrontal cortex to come back online. Within minutes I could think clearly and apologise.<br><br>This model shows that emotional outbursts are not just 'bad behavior' but biology, and that skills like breathing and naming emotions help us regain control." },
 { ch:"biology", q:"What do the cases of Phineas Gage and Broca's patients teach us about how the brain works? Relate this to how scientists study the brain today.",
   outline:["Gage (1848): tamping iron through the frontal lobe → personality change → frontal lobe = personality and self-control.","Broca: damage to Broca's area → telegraphic speech, comprehension intact → localisation of function.","Both are case studies (link to research methods): rich detail but hard to generalise.","Today: fMRI and EEG let us see the living brain; brain-computer interfaces; neuroplasticity.","Personal reflection: why understanding the brain matters (e.g., head injuries in sports, helmets).","Conclusion: specific areas have specific functions."]},
 { ch:"biology", q:"How do neurotransmitters influence our mood and behavior? Discuss serotonin, dopamine and endorphins with examples from daily life.",
   outline:["Define neuron and neurotransmitter (a chemical messenger across the synapse).","Serotonin: mood, sleep, memory; low levels linked to depression.","Dopamine: reward/pleasure; social media likes; excess linked to impulsiveness.","Endorphins: exercise, laughter, natural pain relief.","Personal examples and the healthy brain habits (sleep, food, exercise).","Conclusion."]},
 { ch:"sensation", q:"Differentiate between sensation and perception. Using examples from your daily life, explain sensory adaptation and selective attention.",
   outline:["Sensation = receiving stimulus energy; perception = selecting, organizing, interpreting.","Process: energy → receptors → neural impulses → brain → meaning.","Sensory adaptation: e.g., traffic noise in Dhaka, your own perfume, a chef and hot oil.","Selective attention: focusing in class vs. passers-by noticing other things; the cocktail party effect.","Optional: perceptual expectancy, top-down processing.","Conclusion: perception is an active brain process, not a camera."],
   sample:"Sensation and perception work together but are different. <b>Sensation</b> is the process by which our sensory receptors and nervous system receive and represent stimulus energy from the environment, such as light or sound waves. <b>Perception</b> is the process of selecting, organizing and interpreting that information so it becomes meaningful. For example, when my phone rings, my ears sense the sound waves (sensation), but my brain recognises it as <i>my</i> ringtone and realises someone is calling me (perception).<br><br>One everyday example of how our senses work is <b>sensory adaptation</b>, the diminished sensitivity that comes from constant stimulation. When I first moved near a busy road, the honking and engine noise kept me awake. After a few weeks I stopped noticing it, even though the noise was the same. My sensory system had adapted, freeing my attention for new or changing information. Similarly, a chef stops noticing the heat of frying oil.<br><br><b>Selective attention</b> is the process of focusing on what is important and filtering out what's irrelevant, and it is shaped by motivation. In class I focus on the teacher's slides because I want good grades, while someone walking past the classroom notices completely different things, like who is inside. Another example: at a noisy wedding I can't follow every conversation, but I instantly hear when someone says my name.<br><br>These examples show that perception isn't a camera recording the world. The brain actively chooses and interprets what we experience." },
 { ch:"sensation", q:"Explain signal detection theory with its four outcomes. Give your own real-life examples, including one from modern technology.",
   outline:["Detection depends on the stimulus plus expectation, motivation and alertness.","4 outcomes: hit, miss, false alarm, correct rejection (the 2×2 table).","Fire alarm example from the slide.","Your examples: phantom phone vibration (false alarm); missing your name being called while gaming (miss).","Real-world stakes: doctors reading X-rays, airport security, COVID tests (false positives/negatives).","Conclusion."]},
 { ch:"sensation", q:"How do we see colour? Explain rods, cones and the trichromatic theory, and discuss what the story of 'the blind man who learned to see' tells us about perception.",
   outline:["Rods: black/white, dim light, periphery. Cones: colour and detail, daylight, centre.","Young–Helmholtz trichromatic theory: red, green and blue cones; colour blindness.","Parallel processing; what and where pathways.","Mike May: eyes restored but faces and depth were hard → perception is learned by the brain.","Personal link: night-time vision, phone screens using RGB.","Conclusion."]},
 { ch:"consciousness", q:"Describe the stages of sleep and explain why sleep is important. Reflect on your own sleep habits during exam periods and suggest improvements.",
   outline:["Sleep is not 'being dead': the auditory cortex stays active.","NREM: N1 (5%, light), N2 (45%, memory), N3 (25%, deep: repair, immunity, sleep inertia). REM (25%): dreams, starts ~90 min.","Cycle: 90–110 min, 4–5 cycles per night.","Functions: protection, recovery, memories, creativity, growth.","Your habits: late-night cramming, phone use (blue light → melatonin), caffeine.","4 improvements: fixed schedule, no screens before bed, dark and cool room, limit caffeine.","Conclusion: sleep is part of studying, not time lost from it."],
   sample:"Sleep is a natural, periodic state in which we lose awareness of our surroundings, but the brain is far from 'dead'. The auditory cortex still responds to sounds, which is why an alarm or someone calling my name wakes me up. Sleep is divided into <b>NREM</b> (stages N1–N3, about 75% of the night) and <b>REM</b> sleep (about 25%). <b>N1</b> is the lightest stage, lasting only a few minutes. <b>N2</b> makes up about 45% of sleep; heart rate and body temperature drop, and it supports memory. <b>N3</b>, or slow-wave sleep, is the deepest stage, when the body repairs tissue and strengthens immunity. Being woken from it causes sleep inertia. <b>REM</b> begins about 90 minutes after falling asleep; the brain becomes active like when awake, and most dreaming occurs. One cycle lasts 90–110 minutes, repeating 4–5 times a night.<br><br>Sleep protects us, helps us recover from illness, supports growth and creativity, and, most importantly for students, consolidates memories. Honestly, during exams I often sacrifice sleep: I study until 3 a.m., drink tea to stay awake, and scroll on my phone in bed. The next day I feel foggy and forget things I studied. This makes sense, because I'm cutting short the deep and REM sleep my brain needs to store information, and blue light from my phone delays melatonin.<br><br>To improve, I plan to keep a fixed bedtime, stop using screens an hour before sleep, avoid caffeine after 4 p.m., and study earlier using spaced review. Sleep isn't time lost from studying. It is part of studying." },
 { ch:"consciousness", q:"What is the relationship between attention and consciousness? Discuss the limits of attention with examples, including the impact of smartphones.",
   outline:["Define consciousness and attention (William James quote).","Attention is the gatekeeper to consciousness; unattended stimuli go unnoticed.","Limits: one thing at a time; the invisible gorilla and inattentional blindness.","Multitasking myth: texting while driving, studying with notifications.","Current: 'brain drain' study (a phone on the desk reduces capacity); short-video apps.","Personal strategies: phone in another room, focus blocks.","Conclusion."]},
 { ch:"consciousness", q:"Explain Freud's model of the mind (conscious, preconscious, unconscious) using the iceberg analogy. Give examples of how each level might appear in your own life.",
   outline:["Iceberg: tip = conscious, just below the surface = preconscious, deep under water = unconscious (largest).","Conscious: what you're thinking right now (reading this question).","Preconscious: your phone number, yesterday's lunch.","Unconscious: unexplained fears, Freudian slips, dreams.","Brief evaluation: influential, but hard to test scientifically (falsifiability).","Conclusion."]},
 { ch:"memory", q:"Evaluate your own study techniques using what you've learned about memory (encoding, deep vs. shallow processing, the forgetting curve, and context-dependent memory).",
   outline:["Memory = encoding → storage → retrieval; the three-stage model (sensory → STM → LTM via rehearsal).","Your current method (e.g., re-reading, highlighting = shallow).","Deep encoding: explaining the meaning, linking to personal examples.","Forgetting curve: cramming fades fast → spaced repetition.","Context: study in exam-like conditions; Godden & Baddeley's divers.","Primacy/recency: review the middle topics; organise notes into categories.","Current: the Google effect, AI shortcuts reducing encoding.","Conclusion: a concrete new plan."],
   sample:"Memory involves three processes: <b>encoding</b> (getting information in), <b>storage</b> (keeping it) and <b>retrieval</b> (getting it out when needed). According to the three-stage model, information moves from sensory memory to short-term memory, and only through rehearsal and meaningful encoding does it reach long-term memory.<br><br>Until recently, my main study technique was re-reading slides and highlighting the night before an exam. Psychology shows this is <b>shallow encoding</b>, because I focused on how the words looked rather than what they meant. In class, we remembered more words when we judged whether they were living or non-living, a form of <b>deep encoding</b>. Now I try to explain each concept in my own words and connect it to my life; for example, I remember 'retroactive interference' because learning my new phone number made me forget my old one.<br><br><b>Ebbinghaus' forgetting curve</b> also explains why cramming failed me: we forget most information within the first day unless we review it. Spacing my review over several days is far more effective. I also noticed the <b>serial position effect</b>: I remember the beginning and end of chapters, so I now spend extra time on middle topics. Finally, <b>context-dependent memory</b> (the divers study by Godden and Baddeley) suggests I should practise in quiet, timed conditions similar to the exam hall.<br><br>Today, the 'Google effect' tempts us to rely on searching instead of remembering. My new plan—flashcards, self-quizzing, spaced review and personal examples—uses memory science to study smarter, not longer." },
 { ch:"memory", q:"Why do we forget? Explain decay and interference (proactive and retroactive) with personal examples. Also describe a flashbulb memory you have.",
   outline:["Decay: passive fading over time (the forgetting curve).","Proactive: old → disrupts new (writing last year's date; your old password).","Retroactive: new → disrupts old (new phone number erases the old one).","Memory trick: Proactive = Past; Retroactive = Recent.","Flashbulb memory: emotion (surprise and arousal); place, activity, source, feelings, others, aftermath.","Your flashbulb memory (e.g., COVID lockdown announcement, exam results day).","Note: vivid but not always accurate.","Conclusion."]},
 { ch:"memory", q:"Explain the primacy and recency effects. How can understanding these effects help students, teachers or even advertisers?",
   outline:["Serial position: remember the first and last items, forget the middle.","Primacy → LTM (rehearsed); recency → STM (still active) (Glanzer & Cunitz).","Students: review the middle chapters; break study into short sessions (more beginnings and ends).","Teachers: put key points at the start and the summary at the end.","Advertisers and interviews: first impressions and last impressions.","Personal example.","Conclusion."]},
 { ch:"learning", q:"Explain classical conditioning using Pavlov's experiment, then give an example from your own life, clearly labelling the UCS, UCR, NS/CS and CR.",
   outline:["Pavlov: dogs salivating to footsteps → the discovery.","Before / during / after conditioning, with labels.","Little Albert: fears can be learned; ethics.","Your example (e.g., a notification sound → excitement; a hospital smell → anxiety; an exam-hall bell → nervousness), fully labelled.","Current: exposure therapy for phobias; advertising pairing products with happy music.","Conclusion."],
   sample:"Classical conditioning is learning by association, discovered by the Russian physiologist <b>Ivan Pavlov</b>. While studying digestion, Pavlov noticed that his dogs began salivating before food arrived, simply on hearing the footsteps of the person who fed them. In his experiment, food was the <b>unconditioned stimulus (UCS)</b> because it naturally caused salivation, the <b>unconditioned response (UCR)</b>. A bell was initially a <b>neutral stimulus (NS)</b> that caused no salivation. After the bell was repeatedly paired with food, the bell alone made the dogs salivate. The bell had become a <b>conditioned stimulus (CS)</b>, and salivating to it was the <b>conditioned response (CR)</b>.<br><br>Watson's <b>Little Albert</b> experiment showed that emotions can also be conditioned: a baby learned to fear a white rat after it was paired with a frightening noise. Today this study is considered unethical, but it explains how phobias can develop.<br><br>I have experienced classical conditioning myself. In my school, a loud bell signalled the start of exams, and I always felt nervous during exams. The exam situation was the <b>UCS</b> that naturally caused anxiety (<b>UCR</b>). The bell was originally neutral, but after years of pairing, even hearing a similar bell today (<b>CS</b>) makes my stomach tighten (<b>CR</b>). Similarly, my phone's notification sound now makes me feel excited before I even look at the screen.<br><br>Understanding this helps me see that some reactions are learned, and that they can be unlearned. This is exactly what exposure therapy does for phobias." },
 { ch:"learning", q:"Using examples from your life, explain the difference between positive reinforcement, negative reinforcement, positive punishment and negative punishment. Why is negative reinforcement often confused with punishment?",
   outline:["Operant conditioning: Thorndike (Law of Effect) and Skinner (consequences).","Positive = add, negative = remove; reinforcement ↑, punishment ↓.","One personal example for each of the four.","Why the confusion: 'negative' sounds bad, but it means removing; negative reinforcement still increases behavior.","Current: social media's variable rewards; workplace bonuses; fines.","Conclusion: reinforcement usually works better than punishment."]},
 { ch:"learning", q:"Explain observational learning and latent learning. How do social media influencers shape behavior through observational learning?",
   outline:["Bandura: learning by watching models; Bobo doll study.","4 steps: attention → retention → reproduction → motivation.","Influencers: attention (attractive content), retention (repetition), reproduction (easy tutorials), motivation (likes, status).","Positive vs. negative examples (study-with-me vs. dangerous challenges).","Latent learning: Tolman's rats; the campus directions example; your own example.","Conclusion."]}
];

/* ───────────── MIND MAP ───────────── */
const MINDMAP = {
  name: "PSY 101",
  children: [
    { name: "Intro to Psychology", ch: "intro", children: [
      { name: "Definition", tip: "Psyche (soul) + logia (study) = scientific study of behavior and mental processes" },
      { name: "History", children: [ {name:"Aristotle", tip:"Theorised on learning, memory, emotion (384–322 BCE)"}, {name:"Wundt: first lab", tip:"Leipzig, Germany: psychology becomes a science"}, {name:"Behaviorism", tip:"Watson and Skinner, 1920–60: observable behavior only"} ]},
      { name: "Class demos", children: [ {name:"Stroop effect", tip:"Automatic reading interferes with controlled colour naming"}, {name:"Paris in the the spring", tip:"Top-down processing: we see what we expect"} ]},
      { name: "Subfields", children: [ {name:"Clinical", tip:"Diagnosis and treatment of disorders"}, {name:"Counseling", tip:"Self-understanding and positive change"}, {name:"Developmental", tip:"Change from conception to death"}, {name:"Cognitive", tip:"Higher mental processes"}, {name:"Social", tip:"How others affect us"}, {name:"I/O, Health, Sport…", tip:"Workplace; mind–body; athletes"} ]}
    ]},
    { name: "Research Methods", ch: "research", children: [
      { name: "Critical thinking", tip: "Challenge assumptions, consider context, explore alternatives, reflective skepticism (Brookfield)" },
      { name: "Scientific method", tip: "Falsifiable, probabilistic, explanatory, descriptive, correlational" },
      { name: "Correlation ≠ causation", tip: "Sleep and stress: reverse direction or a third variable (workload)" },
      { name: "Research types", children: [ {name:"Experimental", tip:"Manipulates the IV → cause and effect"}, {name:"Correlational", tip:"Relationship only"}, {name:"Longitudinal", tip:"Same people over years"}, {name:"Cross-sectional", tip:"Different ages, one time"}, {name:"Case study", tip:"In-depth on one person"}, {name:"Qual vs. quant", tip:"Words/meanings vs. numbers"} ]},
      { name: "Variables and hypotheses", children: [ {name:"IV", tip:"What you change"}, {name:"DV", tip:"What you measure"}, {name:"H₀", tip:"No effect"}, {name:"H₁", tip:"Significant effect"} ]},
      { name: "Biases", children: [ {name:"Demand characteristics", tip:"Participants adding random digits for hours"}, {name:"Experimenter effects", tip:"Maze-bright vs. maze-dull rats"}, {name:"Confirmation bias", tip:"Seeking evidence that agrees with us"} ]}
    ]},
    { name: "Biology of Mind", ch: "biology", children: [
      { name: "Brain parts", children: [ {name:"Cerebrum", tip:"Thinking, memory, speech, emotion"}, {name:"Cerebellum", tip:"Balance and movement"}, {name:"Brainstem", tip:"Breathing, heartbeat, digestion"} ]},
      { name: "Lobes", children: [ {name:"Frontal", tip:"Planning, personality, Broca's area"}, {name:"Parietal", tip:"Touch, spatial"}, {name:"Temporal", tip:"Hearing, memory"}, {name:"Occipital", tip:"Vision"} ]},
      { name: "Limbic system", children: [ {name:"Amygdala", tip:"Fear and emotion"}, {name:"Hippocampus", tip:"New memories"}, {name:"Hypothalamus", tip:"Command center → autonomic NS"} ]},
      { name: "Neurons", children: [ {name:"Sensory", tip:"Senses → CNS"}, {name:"Interneurons", tip:"Connect within the CNS"}, {name:"Motor", tip:"CNS → muscles"} ]},
      { name: "Neurotransmitters", children: [ {name:"Serotonin", tip:"Mood; low = depression"}, {name:"Dopamine", tip:"Reward; high = impulsive"}, {name:"Endorphins", tip:"Pleasure, pain relief"} ]},
      { name: "Siegel hand model", tip: "Thumb = amygdala, fingers = prefrontal cortex; 'flipping your lid'" },
      { name: "Case studies", children: [ {name:"Phineas Gage", tip:"Frontal lobe → personality change"}, {name:"Broca's aphasia", tip:"Telegraphic speech, comprehension OK"} ]}
    ]},
    { name: "Sensation & Perception", ch: "sensation", children: [
      { name: "Sensation vs. perception", tip: "Receive energy vs. select, organize, interpret" },
      { name: "Extra senses", children: [ {name:"Vestibular", tip:"Balance"}, {name:"Proprioception", tip:"Body position"} ]},
      { name: "Attention and expectancy", children: [ {name:"Selective attention", tip:"Filter important from irrelevant"}, {name:"Perceptual expectancy", tip:"Experience and culture shape perception"} ]},
      { name: "Thresholds", children: [ {name:"Absolute", tip:"Minimum detected 50% of the time"}, {name:"Difference (JND)", tip:"Smallest detectable difference"} ]},
      { name: "Sensory adaptation", tip: "Constant stimulation → reduced sensitivity (chef, worker)" },
      { name: "Signal detection", children: [ {name:"Hit", tip:"Signal + yes"}, {name:"Miss", tip:"Signal + no"}, {name:"False alarm", tip:"No signal + yes"}, {name:"Correct rejection", tip:"No signal + no"} ]},
      { name: "Vision", children: [ {name:"Rods", tip:"Dim light, peripheral, B/W"}, {name:"Cones", tip:"Colour, detail, daylight"}, {name:"Trichromatic", tip:"Red, green, blue (Young–Helmholtz)"}, {name:"What and where", tip:"Recognition and navigation"}, {name:"Parallel processing", tip:"Colour, motion, form, depth at once"} ]}
    ]},
    { name: "Consciousness & Attention", ch: "consciousness", children: [
      { name: "Consciousness", tip: "Awareness of self, thoughts, surroundings" },
      { name: "Attention", children: [ {name:"William James", tip:"Withdrawal from some things to deal with others"}, {name:"Gatekeeper", tip:"Attention filters what reaches awareness"}, {name:"Limits", tip:"One thing at a time; invisible gorilla"} ]},
      { name: "Freud's iceberg", children: [ {name:"Conscious", tip:"Aware now"}, {name:"Preconscious", tip:"Easily recalled"}, {name:"Unconscious", tip:"Hidden drives, largest part"} ]},
      { name: "Sleep stages", children: [ {name:"N1 (5%)", tip:"Lightest, 1–5 min"}, {name:"N2 (45%)", tip:"HR and temperature drop; memory"}, {name:"N3 (25%)", tip:"Deepest; repair; sleepwalking; inertia"}, {name:"REM (25%)", tip:"Dreams; awake-like brain; ~90 min in"} ]},
      { name: "Sleep cycle", tip: "90–110 min × 4–5 per night; 75% NREM" },
      { name: "Sleep disorders", children: [ {name:"Insomnia", tip:"Can't fall or stay asleep"}, {name:"Sleep apnea", tip:"Breathing stops and restarts"}, {name:"RLS", tip:"Urge to move legs"}, {name:"Hypersomnia", tip:"Excessive sleepiness"}, {name:"Circadian", tip:"Body clock out of sync"} ]}
    ]},
    { name: "Memory", ch: "memory", children: [
      { name: "Processes", children: [ {name:"Encoding", tip:"Input"}, {name:"Storage", tip:"Retention"}, {name:"Retrieval", tip:"Output"} ]},
      { name: "Three-stage model", children: [ {name:"Sensory", tip:"Under 1–3 s"}, {name:"Short-term", tip:"About 20 s, 7±2 items"}, {name:"Long-term", tip:"Unlimited; reached via rehearsal"} ]},
      { name: "LTM types", children: [ {name:"Episodic", tip:"Personal events"}, {name:"Semantic", tip:"Facts"}, {name:"Procedural", tip:"Skills (implicit)"} ]},
      { name: "Improving memory", children: [ {name:"Deep encoding", tip:"Meaning > appearance"}, {name:"Organization", tip:"Categories help recall"}, {name:"Context", tip:"Divers: learn and recall in the same place"} ]},
      { name: "Serial position", children: [ {name:"Primacy", tip:"First items → LTM"}, {name:"Recency", tip:"Last items → STM"} ]},
      { name: "Forgetting", children: [ {name:"Ebbinghaus curve", tip:"Fast at first, then levels off"}, {name:"Decay", tip:"Fades with time"}, {name:"Proactive", tip:"Old disrupts new"}, {name:"Retroactive", tip:"New disrupts old"} ]},
      { name: "Flashbulb memory", tip: "Emotional, surprising events feel vivid" }
    ]},
    { name: "Learning", ch: "learning", children: [
      { name: "Classical conditioning", children: [ {name:"Pavlov's dogs", tip:"Bell + food → salivation to the bell"}, {name:"UCS / UCR", tip:"Food / salivation (natural)"}, {name:"NS → CS", tip:"Bell becomes the conditioned stimulus"}, {name:"CR", tip:"Salivating to the bell"}, {name:"Little Albert", tip:"Learned fear of a white rat (Watson)"} ]},
      { name: "Operant conditioning", children: [ {name:"Thorndike", tip:"Law of Effect"}, {name:"Skinner", tip:"Consequences shape behavior"}, {name:"+ Reinforcement", tip:"Add pleasant ↑"}, {name:"− Reinforcement", tip:"Remove unpleasant ↑"}, {name:"+ Punishment", tip:"Add unpleasant ↓"}, {name:"− Punishment", tip:"Remove pleasant ↓"} ]},
      { name: "Observational", children: [ {name:"Bandura (Bobo doll)", tip:"Kids imitate aggression"}, {name:"4 steps", tip:"Attention → retention → reproduction → motivation"} ]},
      { name: "Latent learning", tip: "Learned without reward, shown when needed (campus route; Tolman)" }
    ]}
  ]
};
