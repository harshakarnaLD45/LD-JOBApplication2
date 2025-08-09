import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Button,
  Chip,
  Divider,
  useMediaQuery,
  useTheme,
  Collapse,
  IconButton,
  Card,
  CardContent,
  Fade,
  Grow,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
  LocationOn,
  Business,
  Work,
  Schedule,
  ExpandMore,
  ExpandLess,
} from '@mui/icons-material';

// Job data with detailed descriptions
const jobRoles = {
  plc: {
    title: 'PLC Programmer & Software-Hardware Integration Specialist',
    location: 'Hybrid | Remote | Onsite (Germany / India)',
    department: 'Automation & Controls / Engineering',
    experience: '1 or 2+ years of Hands-on Experience',
    type: 'Full-time',
    salary: '₹5–6 LPA (based on experience and skills)',
    description: `**About the Role:**

LD Intertech Innovation is seeking a skilled PLC Programmer & Software-Hardware Integration Specialist to join our engineering team. This role is ideal for professionals with strong expertise in PLC programming, HMI/SCADA systems, and real-time software-hardware integration for industrial applications.

You'll be part of automation projects that directly impact product delivery, machine control, and user efficiency.

***Key Responsibilities:***

**PLC Programming & Control Systems**
• Design, program, test, and maintain PLC control logic using platforms such as Siemens (TIA Portal, Step 7), Allen-Bradley (RSLogix, Studio 5000), or similar.
• Develop HMI/SCADA interfaces to allow intuitive user interaction and process monitoring.
• Troubleshoot and resolve issues in PLC and control systems during development, commissioning, and production.

**Software-Hardware Integration**
• Develop and maintain solutions that integrate custom or third-party software applications with automation hardware (e.g., sensors, actuators, drives, industrial PCs).
• Work with APIs, OPC UA, Modbus TCP/IP, and other industrial protocols to enable system interoperability.
• Collaborate with software developers and hardware engineers to ensure real-time and accurate system responses.

**Commissioning & Support**
• Lead in the installation and commissioning of automation systems at client or production sites.
• Provide post-deployment technical support, diagnostics, and optimization.

**Work Arrangement & Travel:**
This is a hybrid/remote role, but applicants must be open to occasional travel to sites in Germany or regions in India for commissioning and support. A valid passport is required.

**Required Qualifications:**
• Bachelor's or Master's degree in Electrical and Electronics Engineering, Automation Engineering, Mechatronics, or a related field.
• 1 or 2+ years of hands-on experience with PLC programming and commissioning.
• Strong understanding of industrial communication protocols and fieldbus systems.
• Experience in integrating SCADA/HMI with PLCs and external software tools.
• Familiarity with programming languages like Structured Text, Ladder Logic, Python and Function Block Diagram.
• Proficiency in troubleshooting electromechanical systems and network interfaces.

**Desirable Skills (Recommended):**
• Knowledge of IIoT (Industrial Internet of Things) platforms and data acquisition tools.
• Experience with robotic automation and vision systems is a plus.
• Familiarity with Python, C#, or JavaScript for writing custom integration scripts.
• Understanding of security in control systems and secure data communication.
• Prior experience in automotive industry environments.

**Soft Skills:**
• Strong analytical thinking and problem-solving abilities.
• Ability to work independently and in cross-functional teams.
• Good communication skills to convey technical concepts clearly.
• Eagerness to stay updated on emerging technologies in automation and integration.

**Work Environment:**
• We don't follow a 9-to-5 structure — we believe in trust, ownership, and flexibility.
• You'll work on real projects that impact users and businesses.
• Our collaborative, transparent culture values output over office hours.`,
    skills: ['PLC Programming', 'Siemens TIA Portal', 'Allen-Bradley', 'HMI/SCADA', 'OPC UA', 'Modbus TCP/IP', 'Python', 'Industrial Automation', 'Software-Hardware Integration']
  },
  intern: {
    title: 'Internship Opportunity – Web, App & Design Roles',
    location: 'Remote',
    department: 'Technology & Design',
    experience: 'Students & Recent Graduates',
    type: 'Internship',
    salary: '₹5,000 – ₹8,000/month',
    description: `**About the Internship**

At LD Intertech Innovation, we're offering exciting internship opportunities for passionate learners in:

• Front-End Development (React, HTML/CSS, JavaScript)
• Back-End Development (Node.js, APIs, Databases)
• Full Stack Development
• Android App Development
• UI/UX Design (Figma, Prototyping, User Research)

You'll work on live, real-world projects with direct mentorship and continuous learning support.

**What You'll Get**

• Hands-on Experience on real development/design projects
• Internship Certificate on completion
• Training & Guidance tailored to your skill level and project needs
• Opportunity for Full-Time Role based on performance
• Work in a flexible, trust-driven remote environment

**Duration:** 3–6 Months
**Start Date:** Immediate
**Offer:** Full-time offer for top performers

**Eligibility:**
• Students currently pursuing or recent graduates
• Basic knowledge in chosen field (Front-end, Back-end, Full-stack, Android, or UI/UX)
• Eagerness to learn and work on real projects
• Good communication skills
• Ability to work independently in a remote environment

**What We're Looking For:**
• Passion for technology and design
• Self-motivated learners who can adapt quickly
• Team players who can collaborate effectively
• Creative problem solvers
• Commitment to complete the internship duration

**Learning Opportunities:**
• Work with modern technologies and frameworks
• Learn industry best practices and coding standards
• Gain experience in project management and client interaction
• Develop portfolio-worthy projects
• Network with experienced professionals in the field

**Work Culture:**
• Flexible working hours
• Trust-based work environment
• Focus on output and learning rather than strict schedules
• Regular feedback and mentorship sessions
• Opportunity to contribute to meaningful projects`,
    skills: ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'Android Development', 'UI/UX Design', 'Figma', 'Git', 'Learning Mindset', 'Remote Work']
  },
  junior_developer: {
    title: 'Junior Software Developer',
    location: 'Austin, TX (Remote Available)',
    department: 'Technology',
    experience: '1-3 years',
    type: 'Full-time',
    salary: '$70,000 - $90,000',
    description: `We're looking for a motivated Junior Software Developer to join our growing engineering team. You'll work on exciting projects while continuing to develop your technical skills in a supportive environment.

**Your Role:**
• Develop and maintain web applications using modern JavaScript frameworks
• Write clean, efficient, and well-documented code
• Participate in agile development processes and sprint planning
• Collaborate with designers and product managers on feature implementation
• Debug and resolve software issues in development and production environments
• Contribute to code reviews and technical discussions
• Learn and adopt new technologies as needed

**Requirements:**
• 1-3 years of professional software development experience
• Strong proficiency in JavaScript and at least one modern framework (React, Vue, Angular)
• Experience with RESTful APIs and database integration
• Knowledge of version control systems (Git) and CI/CD pipelines
• Understanding of responsive web design principles
• Bachelor's degree in Computer Science or equivalent experience
• Excellent problem-solving skills and attention to detail

**Growth Opportunities:**
• Technical mentorship and career development programs
• Conference attendance and learning stipend
• Cross-functional project opportunities
• Clear path to senior developer role
• Stock options and performance bonuses`,
    skills: ['JavaScript', 'React', 'Vue.js', 'Node.js', 'REST APIs', 'Git', 'Agile', 'Problem Solving']
  },
  senior_developer: {
    title: 'Senior Software Developer',
    location: 'New York, NY',
    department: 'Technology',
    experience: '5+ years',
    type: 'Full-time',
    salary: '$120,000 - $160,000',
    description: `We're seeking an experienced Senior Software Developer to lead technical initiatives and mentor junior team members. You'll architect scalable solutions and drive technical excellence across our platform.

**Leadership Responsibilities:**
• Lead the design and architecture of complex software systems
• Mentor junior developers and conduct technical interviews
• Drive technical decision-making and establish best practices
• Collaborate with stakeholders to translate business requirements into technical solutions
• Review code and ensure high-quality standards across the team
• Research and evaluate new technologies and frameworks
• Participate in system design discussions and technical planning

**Technical Requirements:**
• 5+ years of professional software development experience
• Expert-level knowledge of JavaScript, TypeScript, and modern frameworks
• Experience with microservices architecture and distributed systems
• Proficiency in cloud platforms (AWS, Azure, or GCP)
• Strong understanding of database design and optimization
• Experience with containerization (Docker, Kubernetes)
• Knowledge of security best practices and performance optimization
• Excellent communication and leadership skills

**What We Offer:**
• Competitive salary and equity package
• Comprehensive benefits including health, dental, and vision
• Flexible PTO and sabbatical opportunities
• Professional development budget
• Remote work flexibility
• Cutting-edge technology stack`,
    skills: ['JavaScript', 'TypeScript', 'System Architecture', 'AWS', 'Microservices', 'Leadership', 'Mentoring', 'Docker']
  },
  project_manager: {
    title: 'Technical Project Manager',
    location: 'Seattle, WA',
    department: 'Operations',
    experience: '3-7 years',
    type: 'Full-time',
    salary: '$95,000 - $125,000',
    description: `Join our team as a Technical Project Manager where you'll orchestrate complex software projects from conception to delivery. You'll work closely with engineering teams, stakeholders, and clients to ensure successful project outcomes.

**Core Responsibilities:**
• Manage end-to-end software development projects using Agile methodologies
• Coordinate cross-functional teams including developers, designers, and QA engineers
• Define project scope, timelines, and deliverables in collaboration with stakeholders
• Track project progress and communicate status updates to leadership
• Identify and mitigate project risks and dependencies
• Facilitate sprint planning, retrospectives, and daily standups
• Ensure projects are delivered on time, within scope, and budget

**Required Qualifications:**
• 3-7 years of project management experience in software development
• Strong understanding of Agile/Scrum methodologies and tools (Jira, Confluence)
• Experience managing technical projects with development teams
• Excellent communication and stakeholder management skills
• PMP or Scrum Master certification preferred
• Bachelor's degree in Computer Science, Engineering, or related field
• Ability to understand technical concepts and communicate them to non-technical stakeholders

**Key Skills:**
• Project planning and execution
• Risk management and problem-solving
• Team leadership and motivation
• Budget management and resource allocation
• Quality assurance and process improvement

**Career Growth:**
• Path to Senior Project Manager or Program Manager roles
• Opportunity to lead larger, strategic initiatives
• Cross-functional exposure to different business areas`,
    skills: ['Project Management', 'Agile/Scrum', 'Jira', 'Stakeholder Management', 'Risk Management', 'Team Leadership']
  },
  data_scientist: {
    title: 'Data Scientist',
    location: 'Boston, MA (Hybrid)',
    department: 'Analytics',
    experience: '2-5 years',
    type: 'Full-time',
    salary: '$100,000 - $140,000',
    description: `We're looking for a passionate Data Scientist to join our analytics team and help drive data-driven decision making across the organization. You'll work with large datasets to uncover insights and build predictive models.

**What You'll Do:**
• Analyze complex datasets to identify trends, patterns, and business insights
• Develop and deploy machine learning models for predictive analytics
• Create data visualizations and dashboards for stakeholders
• Collaborate with product and engineering teams to implement data solutions
• Design and conduct A/B tests to measure feature effectiveness
• Build automated reporting systems and data pipelines
• Present findings and recommendations to executive leadership

**Technical Requirements:**
• 2-5 years of experience in data science or analytics roles
• Proficiency in Python or R for data analysis and modeling
• Experience with SQL and database management systems
• Knowledge of machine learning algorithms and statistical methods
• Familiarity with data visualization tools (Tableau, Power BI, or similar)
• Experience with cloud platforms and big data technologies
• Strong mathematical and statistical background
• Excellent analytical and problem-solving skills

**Preferred Qualifications:**
• Master's degree in Data Science, Statistics, Mathematics, or related field
• Experience with deep learning frameworks (TensorFlow, PyTorch)
• Knowledge of distributed computing (Spark, Hadoop)
• Experience with version control and collaborative development
• Domain expertise in business analytics or specific industry knowledge

**Impact You'll Make:**
• Drive strategic business decisions through data insights
• Improve product features and user experience through analytics
• Optimize business processes and operational efficiency`,
    skills: ['Python', 'R', 'SQL', 'Machine Learning', 'Statistics', 'Data Visualization', 'A/B Testing', 'Big Data']
  }
};

// Custom component to render text with bold formatting
const FormattedText = ({ text, variant = "body1", sx = {} }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const formatText = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const boldText = part.slice(2, -2);
        return (
          <strong key={index} style={{ fontWeight: 700, color: '#333' }}>
            {boldText}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <Typography
      variant={variant}
      sx={{
        whiteSpace: 'pre-line',
        lineHeight: 1.6,
        color: '#555',
        textAlign: 'left',
        fontSize: isMobile ? '0.9rem' : undefined,
        ...sx,
      }}
    >
      {formatText(text)}
    </Typography>
  );
};

// Styled components
const StyledContainer = styled(Container)(({ theme }) => ({
  minHeight: '100vh',
  padding: theme.spacing(-5),
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  borderRadius: 10,
  boxShadow: 'none',
  overflow: 'hidden',
}));

const HeaderBox = styled(Box)(({ theme }) => ({
  //   background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: '#667eea',
  padding: theme.spacing(1),
  textAlign: 'left',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(1),
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1),
  },
}));

const JobCard = styled(Card)(({ theme }) => ({
  marginTop: theme.spacing(3),
  borderRadius: 15,
  //   boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease',
  // '&:hover': {
  //   transform: 'translateY(-4px)',
  //   boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
  // },
}));

const JobHeader = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: theme.spacing(3),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

const InfoChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  color: 'white',
  '& .MuiChip-icon': {
    color: 'white',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.75rem',
    height: 24,
  },
}));

const SkillChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
  backgroundColor: '#667eea',
  color: 'white',
  fontSize: '0.8rem',
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.7rem',
    height: 24,
  },
}));

const DescriptionBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(0),
  },
}));

const ExpandButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  borderRadius: 25,
  textTransform: 'none',
  fontWeight: 600,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
  },
}));

const JobDescriptions = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [expanded, setExpanded] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const handleRoleChange = (event) => {
    setSelectedRole(event.target.value);
    setExpanded(false); // Reset expansion when changing roles
  };

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };

  const getPreviewText = (description) => {
    const lines = description.split('\n');
    const previewLines = lines.slice(0, isMobile ? 5 : 7);
    return previewLines.join('\n');
  };

  const selectedJob = selectedRole ? jobRoles[selectedRole] : null;

  return (
    <StyledContainer maxWidth="lg" sx={{ padding: 0 }}>
      <StyledPaper>
        <HeaderBox>
          <Typography
            variant={isMobile ? "h5" : "h4"}
            component="h1"
            gutterBottom
            sx={{ fontWeight: 700 }}
          >
            Job Descriptions
          </Typography>
          <Typography
            variant={isMobile ? "body2" : "h6"}
            sx={{ opacity: 0.9 }}
          >
            Explore  career opportunities with us
          </Typography>
        </HeaderBox>

        <Box sx={{ p: isMobile ? "5px 0px" : 1.5 }}>
          <FormControl
            fullWidth
            variant="outlined"
            sx={{ mb: 3 }}
          >
            <InputLabel id="job-role-select-label">Select Job Role</InputLabel>
            <Select
              labelId="job-role-select-label"
              value={selectedRole}
              onChange={handleRoleChange}
              label="Select Job Role"
              sx={{
                borderRadius: 2,
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#667eea',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#764ba2',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#667eea',
                },
              }}
            >
              <MenuItem value="">
                <em>Choose a position</em>
              </MenuItem>
              {Object.entries(jobRoles).map(([key, job]) => (
                <MenuItem key={key} value={key}
                  sx={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: "300px", // adjust as needed
                  }}>
                  {job.title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {selectedJob && (
            <Collapse in={!!selectedJob} timeout={500}>
              <JobCard>
                <CardContent sx={{ padding: isMobile ? 1 : 3 }} >
                  <DescriptionBox>
                    <Typography
                      variant="h5"
                      gutterBottom
                      sx={{
                        color: '#667eea',
                        fontWeight: 600,
                        mb: 2,
                        textAlign: 'left'
                      }}
                    >
                      {selectedJob.title}
                    </Typography>

                    <Box
                      sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 1,
                        mb: 3
                      }}
                    >
                      <InfoChip
                        icon={<LocationOn />}
                        label={selectedJob.location}
                        size={isMobile ? "small" : "medium"}
                        sx={{
                          backgroundColor: '#667eea',
                          color: 'white',
                          '& .MuiChip-icon': {
                            color: 'white',
                          },
                        }}
                      />
                      <InfoChip
                        icon={<Business />}
                        label={selectedJob.department}
                        size={isMobile ? "small" : "medium"}
                        sx={{
                          backgroundColor: '#667eea',
                          color: 'white',
                          '& .MuiChip-icon': {
                            color: 'white',
                          },
                        }}
                      />
                      <InfoChip
                        icon={<Work />}
                        label={selectedJob.experience}
                        size={isMobile ? "small" : "medium"}
                        sx={{
                          backgroundColor: '#667eea',
                          color: 'white',
                          '& .MuiChip-icon': {
                            color: 'white',
                          },
                        }}
                      />
                      <InfoChip
                        icon={<Schedule />}
                        label={selectedJob.type}
                        size={isMobile ? "small" : "medium"}
                        sx={{
                          backgroundColor: '#667eea',
                          color: 'white',
                          '& .MuiChip-icon': {
                            color: 'white',
                          },
                        }}
                      />
                    </Box>

                    <Typography
                      variant={isMobile ? "h6" : "h6"}
                      sx={{
                        mb: 3,
                        fontWeight: 600,
                        color: '#667eea',
                        textAlign: 'left'
                      }}
                    >
                      {selectedJob.salary}
                    </Typography>

                    <Box
                      sx={{
                        position: 'relative',
                        overflow: 'hidden',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    >
                      <FormattedText
                        text={expanded ? selectedJob.description : getPreviewText(selectedJob.description)}
                        sx={{
                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                          transform: expanded ? 'translateY(0)' : 'translateY(0)',
                          opacity: 1,
                        }}
                      />

                      {!expanded && selectedJob.description.split('\n').length > (isMobile ? 5 : 7) && (
                        <Box
                          sx={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '60px',
                            background: 'linear-gradient(transparent, white)',
                            pointerEvents: 'none',
                            transition: 'opacity 0.3s ease',
                          }}
                        />
                      )}
                    </Box>

                    {selectedJob.description.split('\n').length > (isMobile ? 5 : 7) && (
                      <ExpandButton
                        variant="outlined"
                        onClick={toggleExpanded}
                        endIcon={
                          <Box
                            sx={{
                              transition: 'transform 0.3s ease',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: '5px 0px',
                              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                            }}
                          >
                            <ExpandMore />
                          </Box>
                        }
                        sx={{
                          borderColor: '#667eea',
                          color: '#667eea',
                          '&:hover': {
                            borderColor: '#764ba2',
                            backgroundColor: 'rgba(102, 126, 234, 0.1)',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                          },
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                      >
                        {expanded ? 'See Less' : 'See More'}
                      </ExpandButton>
                    )}

                    <Divider sx={{ my: 3 }} />

                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{
                        color: '#667eea',
                        fontWeight: 600,
                        mb: 2,
                        textAlign: 'left'
                      }}
                    >
                      Required Skills
                    </Typography>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedJob.skills.map((skill, index) => (
                        <SkillChip
                          key={index}
                          label={skill}
                          size={isMobile ? "small" : "medium"}
                        />
                      ))}
                    </Box>
                  </DescriptionBox>
                </CardContent>
              </JobCard>
            </Collapse>
          )}

          {!selectedRole && (
            <Box
              sx={{
                textAlign: 'center',
                py: 8,
                color: '#666'
              }}
            >
              <Work sx={{ fontSize: 64, mb: 2, opacity: 0.5 }} />
              <Typography variant="h6" gutterBottom>
                Select a job role to view details
              </Typography>
              <Typography variant="body2">
                Choose from our available positions to see the complete job description
              </Typography>
            </Box>
          )}
        </Box>
      </StyledPaper>
    </StyledContainer>
  );
};

export default JobDescriptions;