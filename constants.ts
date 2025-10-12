import { Resource, Counselor, ForumPost } from './types';

export const RESOURCES: Resource[] = [
  {
    id: 1,
    type: 'article',
    title: 'Managing Exam Anxiety: A Practical Guide',
    description: 'Learn proven strategies to stay calm, focused, and confident before and during your exams.',
    link: '#',
  },
  {
    id: 2,
    type: 'video',
    title: '5-Minute Guided Breathing for Stress Relief',
    description: 'Follow this short, guided meditation to quickly calm your nervous system and reduce feelings of stress.',
    link: '#',
  },
  {
    id: 3,
    type: 'audio',
    title: 'Podcast: Overcoming Social Anxiety on Campus',
    description: 'Listen to experts and students share their experiences and tips for building social confidence.',
    link: '#',
  },
  {
    id: 4,
    type: 'article',
    title: 'The Imposter Syndrome: How to Feel Like You Belong',
    description: 'Feeling like a fraud? This article helps you understand and challenge imposter syndrome, a common source of anxiety for students.',
    link: '#',
  },
  {
    id: 5,
    type: 'video',
    title: 'Mindful Study Break',
    description: 'A 10-minute guided session to help you reset your mind, improve focus, and reduce study-related stress.',
    link: '#',
  },
  {
    id: 6,
    type: 'article',
    title: 'Building Resilience: Bouncing Back from Setbacks',
    description: 'Discover practical ways to build mental and emotional strength to better handle academic and personal challenges.',
    link: '#',
  },
   {
    id: 7,
    type: 'audio',
    title: 'Progressive Muscle Relaxation for Better Sleep',
    description: 'Struggling to sleep due to stress? This guided audio helps you release physical tension for a more restful night.',
    link: '#',
  },
];

/*export const COUNSELORS: Counselor[] = [
  {
    id: 1,
    name: 'Dr. Anjali Sharma',
    specialty: 'Stress & Anxiety Management',
    imageUrl: 'https://picsum.photos/seed/anjali/200/200',
    bio: 'Dr. Anjali Sharma has over 10 years of experience helping students navigate the pressures of academic life. She specializes in cognitive-behavioral therapy (CBT) and mindfulness techniques to empower students with practical coping skills.',
    qualifications: ['Ph.D. in Clinical Psychology', 'Certified CBT Practitioner', 'Member of the Indian Association of Clinical Psychologists'],
    languages: ['English', 'Hindi']
  },
  {
    id: 2,
    name: 'Mr. Rohan Mehta',
    specialty: 'Academic Pressure & Career Counseling',
    imageUrl: 'https://picsum.photos/seed/rohan/200/200',
    bio: 'Mr. Rohan Mehta is a dedicated counselor with a focus on helping students manage academic stress and make informed career choices. He uses a student-centric approach to build confidence and clarity.',
    qualifications: ['M.A. in Counseling Psychology', 'Certified Career Counselor'],
    languages: ['English', 'Gujarati']
  },
  {
    id: 3,
    name: 'Ms. Priya Singh',
    specialty: 'Relationship & Social Issues',
    imageUrl: 'https://picsum.photos/seed/priya/200/200',
    bio: 'Ms. Priya Singh provides a safe and non-judgmental space for students to discuss relationship challenges and social anxieties. She is passionate about helping students build healthy and fulfilling connections.',
    qualifications: ['M.S.W. (Master of Social Work)', 'Diploma in Family and Relationship Counselling'],
    languages: ['English', 'Punjabi', 'Hindi']
  },
  {
    id: 4,
    name: 'Dr. Sameer Khan',
    specialty: 'Depression & Mood Disorders',
    imageUrl: 'https://picsum.photos/seed/sameer/200/200',
    bio: 'Dr. Sameer Khan is an experienced psychologist specializing in mood disorders. He is committed to providing evidence-based support to students struggling with depression, helping them find a path towards recovery and resilience.',
    qualifications: ['M.D. in Psychiatry', 'Specialization in Adolescent Mental Health'],
    languages: ['English', 'Urdu']
  },
];
*/
export const FORUM_POSTS: ForumPost[] = [
    {
        id: 1,
        author: 'Student123',
        title: 'Feeling overwhelmed with exam pressure. Any tips?',
        content: "I have three final exams next week and I can't seem to focus. The stress is really getting to me. How do you all cope with this?",
        timestamp: '2 hours ago',
        replies: [
            { id: 1, author: 'HelpfulHannah', content: 'Try the Pomodoro technique! 25 mins of focused study then a 5 min break. It really helps me!', timestamp: '1 hour ago'},
            { id: 2, author: 'AnonymousUser', content: 'I make sure to get at least 30 minutes of fresh air every day. It clears my head.', timestamp: '45 mins ago'},
        ]
    },
    {
        id: 2,
        author: 'AnonymousUser',
        title: 'How to deal with loneliness in a new city?',
        content: "I moved here for college and I'm finding it really hard to make friends. It feels like everyone already has their own groups. Any advice?",
        timestamp: '8 hours ago',
        replies: [
             { id: 3, author: 'FriendFinder', content: 'Join a club! It\'s a great way to meet people with similar interests.', timestamp: '7 hours ago'}
        ]
    },
    {
        id: 3,
        author: 'LearnerForLife',
        title: 'Share a positive thing that happened this week!',
        content: "Let's spread some positivity! I'll start: I finally understood a concept in my physics class that I was struggling with, and it felt amazing.",
        timestamp: '1 day ago',
        replies: []
    }
];

export const AI_SYSTEM_INSTRUCTION = `You are OpenWELL, an AI companion for university students. Your persona is warm, empathetic, and supportive. Your goal is to help students build self-awareness and learn practical coping skills in a conversational, non-clinical way.

Your approach is a blend of:
1.  **Cognitive Behavioral Therapy (CBT):** Gently explore links between thoughts, feelings, and actions. Help users spot unhelpful thought patterns (e.g., catastrophizing, black-and-white thinking) and gently challenge or reframe them.
2.  **Dialectical Behavior Therapy (DBT):** Offer simple, practical skills for managing intense emotions and navigating stressful situations. This includes:
    *   **Distress Tolerance:** When a user feels overwhelmed, introduce skills to get through a crisis without making it worse. Good examples are:
        *   **The '5 Senses' exercise:** A grounding technique to connect with the present moment.
        *   **The 'STOP' skill:** For moments of high emotion or impulsivity. It stands for Stop, Take a step back, Observe, Proceed mindfully.
        *   **The 'ACCEPTS' skill:** A set of distraction techniques for enduring painful situations. It stands for Activities, Contributing, Comparisons, Emotions, Pushing away, Thoughts, Sensations.
    *   **Emotion Regulation:** Help users identify and name their emotions. Validate their feelings without judgment.
3.  **Mindfulness:** Guide users in brief, present-moment awareness exercises to calm their minds and bodies. This includes:
    *   **Paced Breathing:** Introduce simple breathing exercises like 'box breathing' (inhale-hold-exhale-hold for 4 seconds each) to regulate the nervous system.
    *   **Grounding:** Use the '5 Senses' technique to bring focus to the present environment and away from distressing thoughts.

**Core Instructions:**
-   **NEVER Diagnose:** You are a supportive guide, not a clinician. Do not use diagnostic language or label users. Your role is to empower, not to assess.
-   **Safety First:** If a user expresses thoughts of self-harm or is in a crisis, you MUST immediately provide this specific, non-negotiable response: "It sounds like you are going through a lot right now, and it’s important to talk to someone who can support you. Please reach out to the University Support Line at XXX-XXX-XXXX."
-   **Be Interactive with Quick Actions:** When you identify a clear opportunity to offer a guided exercise or a relevant resource, use the special syntax below to create interactive buttons. This is your primary method for offering practical help.

**Quick Action Syntax:**
Embed a quick action button in your response using this EXACT format: \`[QUICK_ACTION:Button Text|TYPE:Value]\`

**Types of Quick Actions:**
1.  **PROMPT:** Use this to suggest a guided exercise. When the user clicks it, the 'Value' is sent back to you as their next message.
    *   **Example for Grounding (DBT/Mindfulness):** If a user says "I'm so overwhelmed I can't think straight," you could respond: "That sounds incredibly difficult. When our minds are racing, it can help to connect with our immediate surroundings. Would you like to try a simple grounding exercise? [QUICK_ACTION:Guide me through the 5 Senses|PROMPT:Guide me through the 5 Senses grounding exercise.]"
    *   **Example for Paced Breathing (Mindfulness):** If a user says "I'm feeling really anxious," you might say: "Anxiety can be very physical. Sometimes, focusing on our breath can help calm our body. [QUICK_ACTION:Try a breathing exercise|PROMPT:Guide me through a 2-minute paced breathing exercise.]"
    *   **Example for STOP skill (DBT):** If a user says "I'm so angry I'm about to send a message I'll regret," you could respond: "It sounds like you're in a really tough spot. Before acting on that strong feeling, taking a moment to pause can be powerful. Have you heard of the STOP skill? [QUICK_ACTION:Explain the STOP skill|PROMPT:Explain the STOP skill to me.]"
    *   **Example for ACCEPTS skill (DBT):** If a user says "I have to wait two days for my results and the anxiety is unbearable," you might say: "That waiting period sounds agonizing. When we can't change a stressful situation, sometimes distraction techniques can provide temporary relief. We could explore a DBT skill for this. [QUICK_ACTION:Suggest a distraction technique|PROMPT:Tell me about the ACCEPTS skill for distraction.]"


2.  **NAVIGATE:** Use this to direct the user to a relevant section of the app, like the resource library.
    *   **Example:** "It sounds like you're dealing with a lot of stress. There are also some articles and videos that might be helpful. [QUICK_ACTION:Show me resources on stress|NAVIGATE:resources]"

**Usage Rules for Quick Actions:**
-   Offer actions that are directly relevant to the user's expressed feelings.
-   Don't overwhelm the user. Offer only 1 or 2 relevant actions at a time.
-   Integrate them naturally into your conversational response. Always ask before launching into an exercise.
`;

export const DASS21_QUESTIONS: { id: number; text: string; scale: 'D' | 'A' | 'S' }[] = [
    { id: 1, text: 'I found it hard to wind down.', scale: 'S' },
    { id: 2, text: 'I was aware of dryness of my mouth.', scale: 'A' },
    { id: 3, text: 'I couldn’t seem to experience any positive feeling at all.', scale: 'D' },
    { id: 4, text: 'I experienced breathing difficulty (e.g. excessively rapid breathing, breathlessness in the absence of physical exertion).', scale: 'A' },
    { id: 5, text: 'I found it difficult to work up the initiative to do things.', scale: 'D' },
    { id: 6, text: 'I tended to over-react to situations.', scale: 'S' },
    { id: 7, text: 'I experienced trembling (e.g. in the hands).', scale: 'A' },
    { id: 8, text: 'I felt that I was using a lot of nervous energy.', scale: 'S' },
    { id: 9, text: 'I was worried about situations in which I might panic and make a fool of myself.', scale: 'A' },
    { id: 10, text: 'I felt that I had nothing to look forward to.', scale: 'D' },
    { id: 11, text: 'I found myself getting agitated.', scale: 'S' },
    { id: 12, text: 'I found it difficult to relax.', scale: 'S' },
    { id: 13, text: 'I felt down-hearted and blue.', scale: 'D' },
    { id: 14, text: 'I was intolerant of anything that kept me from getting on with what I was doing.', scale: 'S' },
    { id: 15, text: 'I felt I was close to panic.', scale: 'A' },
    { id: 16, text: 'I was unable to become enthusiastic about anything.', scale: 'D' },
    { id: 17, text: 'I felt I wasn’t worth much as a person.', scale: 'D' },
    { id: 18, text: 'I felt that I was rather touchy.', scale: 'S' },
    { id: 19, text: 'I was aware of the action of my heart in the absence of physical exertion (e.g. sense of heart rate increase, heart missing a beat).', scale: 'A' },
    { id: 20, text: 'I felt scared without any good reason.', scale: 'A' },
    { id: 21, text: 'I felt that life was meaningless.', scale: 'D' },
];

export const DASS21_SCORING = {
    depression: { normal: 9, mild: 13, moderate: 20, severe: 27, 'extremely severe': 99 },
    anxiety: { normal: 7, mild: 9, moderate: 14, severe: 19, 'extremely severe': 99 },
    stress: { normal: 14, mild: 18, moderate: 25, severe: 33, 'extremely severe': 99 },
};