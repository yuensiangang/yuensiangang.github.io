export interface Instrument {
  slug: string;
  title: string;
  status: string;
  platform: string;
  summary: string;
  overview: string;
  applications: string[];
  image?: string;
  imageAlt?: string;
  resources: {
    label: string;
    url: string;
  }[];
  requestSubject: string;
}

export const instruments: Instrument[] = [
  {
    slug: 'ami',
    title: 'Apathy-Motivation Index (AMI)',
    status: 'Validated research instrument',
    platform: 'Questionnaire',
    summary: 'A multidimensional self-report measure of apathy and motivation.',
    overview: 'The Apathy-Motivation Index was developed to assess individual differences in motivation across behavioural activation, social motivation and emotional sensitivity. Originally validated in healthy and clinical populations, the AMI has subsequently been adapted for different languages, age groups and caregiver-based assessment.',
    applications: [
      'Multidimensional assessment of apathy and motivation',
      'Clinical and non-clinical research',
      'Longitudinal assessment',
      'Investigating relationships between motivation and everyday functioning',
    ],
    resources: [
      {
        label: 'Original AMI publication',
        url: 'https://doi.org/10.1371/journal.pone.0169938',
      },
      {
        label: 'Caregiver version',
        url: 'https://doi.org/10.1111/jnp.12262',
      },
      {
        label: 'Child version',
        url: 'https://doi.org/10.3758/s13428-023-02184-4',
      },
      {
        label: 'Chinese version',
        url: 'https://doi.org/10.3758/s13428-025-02686-3',
      },
      {
        label: 'French version',
        url: 'https://doi.org/10.3389/fpsyg.2023.1252965',
      },
      {
        label: 'Italian version',
        url: 'https://doi.org/10.1007/s10072-023-06774-0',
      },
      {
        label: 'Dutch version',
        url: 'https://doi.org/10.3390/jcm10112447',
      },
    ],
    requestSubject: 'AMI research use or translation enquiry',
  },

  {
    slug: 'option-generation',
    title: 'Option Generation Task (OGT)',
    status: 'Established research tool',
    platform: 'Android and web-based analysis',
    summary: 'A computational approach to measuring spontaneous action generation and motor creativity.',
    overview: 'The Option Generation Task investigates how people spontaneously generate actions without being presented with a predefined set of choices. Participants generate unique paths between two points on a touchscreen, and computational analysis characterises the fluency, uniqueness and diversity of the resulting responses.',
    applications: [
      'Spontaneous action generation',
      'Motor creativity and behavioural flexibility',
      'Motivational mechanisms',
      'Cognitive neuroscience and psychopharmacology research',
    ],
    resources: [
      {
        label: 'Current Biology (2018)',
        url: 'https://doi.org/10.1016/j.cub.2018.03.069',
      },
      {
        label: 'Brain (2022)',
        url: 'https://doi.org/10.1093/brain/awab429',
      },
    ],
    requestSubject: 'Option Generation Task enquiry',
  },

  {
    slug: 'cognitive-motivation',
    title: 'Cognitive Motivation Task (CMT)',
    status: 'Established research tool',
    platform: 'Android',
    summary: 'Quantifying willingness to invest cognitive effort in pursuit of reward.',
    overview: 'The Cognitive Motivation Task, described as the Cognitive Effort Motivation Task in the original publication, assesses how individuals evaluate mental effort against potential rewards. Behavioural responses and computational modelling provide quantitative insights into individual differences in cognitive motivation.',
    applications: [
      'Cognitive effort-based decision-making',
      'Motivation and reward processing',
      'Depression and computational psychiatry',
      'Learning and developmental research',
    ],
    resources: [
      {
        label: 'Psychological Medicine (2023)',
        url: 'https://doi.org/10.1017/S0033291722000964',
      },
    ],
    requestSubject: 'Cognitive Motivation Task enquiry',
  },

  {
    slug: 'eyegaze',
    title: 'EyeGaze Data Collection App',
    status: 'Research technology',
    platform: 'Android',
    summary: 'Digital infrastructure for collecting structured gaze-related research data.',
    overview: 'The EyeGaze Data Collection App captures synchronised camera frames and stimulus metadata during structured on-screen fixation protocols. It provides an infrastructure for collecting and exporting data for subsequent analysis in developmental and behavioural research.',
    applications: [
      'Eye gaze modelling',
      'Multimodal behavioural research',
      'Developmental assessment research',
      'Structured digital data collection',
    ],
    resources: [],
    requestSubject: 'EyeGaze Data Collection App enquiry',
  },
];

export const emergingTools = [
  {
    title: 'Personalised Learning Agent',
    status: 'Collaborative SIT CET initiative',
    summary: 'Pedagogically grounded AI learning support that adapts to individual learner needs and supports metacognition.',
    href: '/projects/personalised-ai-learning/',
  },
  {
    title: 'TransferBuddy',
    status: 'Prototype in development',
    summary: 'An intelligent learning companion designed to help learners transfer knowledge and skills into professional practice.',
    href: '/projects/transferbuddy/',
  },
  {
    title: 'Human–Agent Research Testbed',
    status: 'Research prototype',
    summary: 'An experimental environment for investigating human cognition, agency and performance during AI-assisted knowledge work.',
    href: '/projects/human-ai-knowledge-work/',
  },
];
