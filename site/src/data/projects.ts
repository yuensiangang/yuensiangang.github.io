export interface Project {
  slug: string;
  pillarId: string;
  title: string;
  status: string;
  summary: string;
  overview: string;
  questions: string[];
  approach: string;
}

export const projects: Project[] = [
  {
    slug: 'cognitive-motivation',
    pillarId: 'cognition',
    title: 'Cognitive Motivation in Depression',
    status: 'Research programme',
    summary: 'Investigating the cognitive and neural mechanisms underlying willingness to invest mental effort.',
    overview: 'Motivational difficulties in depression can affect the ability to initiate and sustain cognitively demanding activities. This research investigates how individuals evaluate the costs and benefits of cognitive effort, and how these processes relate to psychiatric symptoms.',
    questions: [
      'How do people evaluate cognitive effort in relation to potential rewards?',
      'How are effort-based decisions altered in depression?',
      'Which neural and computational mechanisms contribute to motivational difficulties?',
    ],
    approach: 'We combine behavioural experiments, computational modelling and neuroimaging to investigate the mechanisms underlying cognitive motivation.',
  },

  {
    slug: 'social-apathy',
    pillarId: 'cognition',
    title: 'Social Apathy and Psychiatric Disorders',
    status: 'Collaborative research',
    summary: 'Understanding social motivation, social disengagement and their relationship with psychiatric symptoms and everyday functioning.',
    overview: 'Social disengagement can arise from different psychological mechanisms, including diminished motivation, reduced pleasure, emotional difficulties and contextual barriers. This programme investigates the distinct contribution of social apathy across psychiatric and non-clinical populations.',
    questions: [
      'Can social apathy be distinguished from other motivational and affective symptoms?',
      'How does social motivation relate to real-world social functioning?',
      'How can multidimensional assessments improve our understanding of social disengagement?',
    ],
    approach: 'The research brings together psychometric assessment, clinical measures, computational perspectives and approaches to studying motivation in everyday life.',
  },

  {
    slug: 'metacognition',
    pillarId: 'learning',
    title: 'Metacognition for Lifelong Learning',
    status: 'Ongoing research programme',
    summary: 'Developing and evaluating interventions that strengthen adults’ capacity to learn independently and effectively.',
    overview: 'Effective lifelong learning requires more than acquiring new knowledge. Learners must also be able to monitor their understanding, regulate their learning strategies and adapt when existing approaches are ineffective. This collaborative Science of Learning programme investigates how these capabilities can be systematically developed.',
    questions: [
      'Can metacognitive skills be strengthened through structured training?',
      'How do metacognitive interventions influence learning strategies and outcomes?',
      'How can technology support sustained self-regulated learning?',
    ],
    approach: 'The programme combines technology-enhanced learning interventions with complementary behavioural, cognitive and self-report measures to investigate changes in learning and metacognition.',
  },

  {
    slug: 'dalqi',
    pillarId: 'learning',
    title: 'Digital Adult Learning Quality Index',
    status: 'Ongoing applied research',
    summary: 'Developing meaningful ways to evaluate digital learning quality, effectiveness and transfer.',
    overview: 'Digital adult learning is often evaluated using measures such as completion rates, satisfaction and engagement. However, these indicators alone may not adequately capture the quality of learning or its relevance to real-world practice. DALQI aims to develop a more rigorous and comprehensive approach to evaluating digital adult learning.',
    questions: [
      'What constitutes high-quality digital learning for adult learners?',
      'How can effectiveness and learning transfer be meaningfully assessed?',
      'How can evaluation frameworks support evidence-informed educational decisions?',
    ],
    approach: 'The research examines learning effectiveness, transfer, learner experience, inclusivity and cost-effectiveness, with the goal of informing practical approaches to digital learning evaluation.',
  },

  {
    slug: 'mimosa',
    pillarId: 'learning',
    title: 'Multimodal Developmental Assessment',
    status: 'Collaborative research',
    summary: 'Exploring digital and multimodal approaches to developmental screening research.',
    overview: 'Accessible developmental assessment technologies may help researchers and clinicians better understand early behavioural differences. The MIMOSA collaboration investigates multimodal approaches to studying developmental indicators relevant to autism screening.',
    questions: [
      'Can digital behavioural indicators support developmental assessment research?',
      'How can multimodal information be analysed to identify meaningful developmental patterns?',
      'How can computational approaches support reliable and interpretable assessment?',
    ],
    approach: 'ATLAS Lab contributes to the collaborative research through data analysis and computational modelling. Its role at SIT focuses on the analysis of research data rather than participant recruitment, screening or data collection.',
  },

  {
    slug: 'personalised-ai-learning',
    pillarId: 'human-ai',
    title: 'Personalised AI Learning Systems',
    status: 'Collaborative SIT CET initiative',
    summary: 'Exploring how adaptive AI can support individual learning needs, metacognition and human agency.',
    overview: 'Artificial intelligence creates opportunities to move beyond uniform approaches to learning. As part of a broader collaborative initiative at SIT, this work explores how intelligent systems can provide personalised, pedagogically grounded learning experiences that adapt to individual learners.',
    questions: [
      'How can intelligent systems adapt learning support to individual needs?',
      'How can AI support metacognition and self-regulated learning?',
      'How can personalisation strengthen rather than replace human agency?',
    ],
    approach: 'The initiative integrates learning science, behavioural insights, learner modelling and emerging AI capabilities to explore adaptive educational experiences.',
  },

  {
    slug: 'transferbuddy',
    pillarId: 'human-ai',
    title: 'TransferBuddy',
    status: 'Prototype in development',
    summary: 'An intelligent learning companion designed to support the transfer of knowledge and skills into real-world professional practice.',
    overview: 'Learners may successfully acquire knowledge in formal education but encounter difficulties applying that knowledge in complex real-world settings. TransferBuddy is a collaborative educational technology project exploring how intelligent learning companions can help learners prepare for, reflect on and improve their professional practice.',
    questions: [
      'What factors prevent learners from applying knowledge in real-world contexts?',
      'How can structured reflection support future action and adaptive expertise?',
      'How can intelligent companions provide appropriate, personalised learning scaffolds?',
    ],
    approach: 'The project draws on experiential learning, metacognition and learning transfer to develop an educational prototype. Its initial application is in healthcare education, where it supports learning rather than patient-specific clinical decision-making.',
  },

  {
    slug: 'human-ai-knowledge-work',
    pillarId: 'human-ai',
    title: 'Human–AI Collaboration in Knowledge Work',
    status: 'Research prototype',
    summary: 'Investigating how AI assistance influences human cognition, decision-making, agency and performance during knowledge work.',
    overview: 'As AI agents become increasingly capable of supporting complex knowledge work, important questions arise about their effects on human understanding, cognitive strategies and adaptive performance. This research explores how human–AI interaction shapes both immediate outcomes and the processes underlying them.',
    questions: [
      'How does AI assistance influence human cognitive strategies and task performance?',
      'Under what conditions does AI support or undermine human agency?',
      'How can human–AI collaboration be designed and evaluated scientifically?',
    ],
    approach: 'The research includes the development of experimental environments for investigating human–agent collaboration, with an emphasis on behavioural measurement, human-centred evaluation and cognitive mechanisms.',
  },
];