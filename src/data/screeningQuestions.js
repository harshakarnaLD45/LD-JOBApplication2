export const screeningQuestions = {
  intern: [
    {
      type: 'radio',
      question: 'Are you available to join the internship full-time (remotely) for the next 3–6 months?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'radio',
      question: 'Do you have basic knowledge or working experience with the tools/tech relevant to your domain (e.g., React, Node, Figma, Android Studio)?',
      required: false,
      options: ['Yes', 'No']
    },
    {
      type: 'text',
      question: 'Have you worked on any personal or academic projects? If yes, please share the link (GitHub/portfolio):',
      required: false,
      placeholder: 'Enter GitHub/portfolio link or describe your projects'
    },
    {
      type: 'radio',
      question: 'Do you have a working laptop, a reliable internet connection, and a quiet workspace at home?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'radio',
      question: 'Are you open to a full-time role after the internship if performance is good?',
      required: false,
      options: ['Yes', 'No', 'Maybe']
    },
    {
      type: 'radio',
      question: 'Are you comfortable with the monthly stipend of ₹5,000 – ₹8,000?',
      required: true,
      options: ['Yes', 'No']
    }
  ],
  plc: [
    {
      type: 'radio',
      question: 'Do you have 1+ years of hands-on experience with PLC programming (e.g., Siemens, Allen-Bradley)?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'radio',
      question: 'Have you worked with industrial protocols (OPC UA, Modbus, etc.) before?',
      required: false,
      options: ['Yes', 'No']
    },
    {
      type: 'text',
      question: 'Briefly describe a past automation project or SCADA integration you\'ve worked on:',
      required: false,
      placeholder: 'Describe your automation/SCADA project experience'
    },
    {
      type: 'radio',
      question: 'Are you open to occasional travel to Germany or other regions in India?',
      required: false,
      options: ['Yes', 'No', 'Maybe']
    },
    {
      type: 'radio',
      question: 'Do you have a valid passport?',
      required: false,
      options: ['Yes', 'No']
    },
    {
      type: 'radio',
      question: 'Are you comfortable working in a flexible, non-9-to-5 setup?',
      required: false,
      options: ['Yes', 'No']
    }
  ],
  junior_developer: [
    {
      type: 'radio',
      question: 'Do you have 1-3 years of professional software development experience?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'radio',
      question: 'Are you proficient in JavaScript and at least one modern framework (React, Vue, Angular)?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'text',
      question: 'Please describe a recent project you worked on and the technologies you used:',
      required: false,
      placeholder: 'Describe your recent development project'
    },
    {
      type: 'radio',
      question: 'Are you comfortable working in an agile development environment?',
      required: false,
      options: ['Yes', 'No', 'Limited experience but willing to learn']
    }
  ],
  senior_developer: [
    {
      type: 'radio',
      question: 'Do you have 5+ years of professional software development experience?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'radio',
      question: 'Have you led technical initiatives or mentored junior developers?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'text',
      question: 'Describe your experience with system architecture and design decisions:',
      required: false,
      placeholder: 'Describe your architecture and design experience'
    },
    {
      type: 'radio',
      question: 'Are you experienced with cloud platforms (AWS, Azure, or GCP)?',
      required: false,
      options: ['Yes', 'No', 'Some experience']
    }
  ],
  project_manager: [
    {
      type: 'radio',
      question: 'Do you have 3-7 years of project management experience in software development?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'radio',
      question: 'Are you certified in PMP or Scrum Master methodologies?',
      required: false,
      options: ['Yes', 'No', 'In progress']
    },
    {
      type: 'text',
      question: 'Describe a challenging project you managed and how you handled it:',
      required: false,
      placeholder: 'Describe your project management experience'
    },
    {
      type: 'radio',
      question: 'Are you comfortable managing cross-functional teams?',
      required: true,
      options: ['Yes', 'No']
    }
  ],
  data_scientist: [
    {
      type: 'radio',
      question: 'Do you have 2-5 years of experience in data science or analytics roles?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'radio',
      question: 'Are you proficient in Python or R for data analysis and modeling?',
      required: true,
      options: ['Yes', 'No']
    },
    {
      type: 'text',
      question: 'Describe a machine learning project you worked on and its business impact:',
      required: false,
      placeholder: 'Describe your ML project and its impact'
    },
    {
      type: 'radio',
      question: 'Do you have experience with cloud platforms and big data technologies?',
      required: false,
      options: ['Yes', 'No', 'Some experience']
    }
  ]
};