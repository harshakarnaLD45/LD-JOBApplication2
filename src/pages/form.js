import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  Button,
  Paper,
  LinearProgress,
  Alert,
  FormHelperText,
  Divider,
  FormGroup,
  Chip,
  OutlinedInput,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import logo from '../assets/LOGO.png'; // Adjust the path to your logo image
import JobDecriptions from "./JobDecriptions";
import ScreeningPage from "./screeningPage";
// Styled components to match the original design
const StyledContainer = styled(Container)(({ theme }) => ({
  minHeight: '100vh',
  background: 'Black',
  padding: theme.spacing(3),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  [theme.breakpoints.down('sm')]: {

    padding: theme.spacing(1,0),
  },

}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  width: '50%',
  maxWidth: 'none',
  // background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  borderRadius: 20,
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
  width: '50%',
  [theme.breakpoints.down('lg')]: {
    width: '70%',
  },
  [theme.breakpoints.down('md')]: {
    width: '90%',
  },
  [theme.breakpoints.down('sm')]: {
    width: '95%',

  },
}));

const HeaderBox = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: theme.spacing(4),
  textAlign: 'center',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(3),
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

const SectionBox = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(5),
  // borderLeft: '4px solid #667eea',
  paddingLeft: theme.spacing(0),
  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(4),
  },
  [theme.breakpoints.down('sm')]: {
    marginBottom: theme.spacing(1.5),
    borderLeftWidth: '3px',
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  color: '#667eea',
  fontSize: '1.5em',
  marginBottom: theme.spacing(2),
  textAlign: 'left',
  fontWeight: 600,
  [theme.breakpoints.down('md')]: {
    fontSize: '1.3em',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.2em',
    marginBottom: theme.spacing(1.5),
  },
}));

const SectionDescription = styled(Typography)(({ theme }) => ({
  color: '#666',
  marginBottom: theme.spacing(3),
  fontStyle: 'italic',
  textAlign: 'left',
  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(2.5),
    fontSize: '0.95em',
  },
  [theme.breakpoints.down('sm')]: {
    marginBottom: theme.spacing(2),
    fontSize: '0.9em',
  },
}));

// Form row container for responsive layout
const FormRow = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(3),
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    gap: theme.spacing(2),
    marginBottom: theme.spacing(2),
  },
}));

// Form field container
const FormField = styled(Box)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
}));

// Full width form field
const FullWidthField = styled(Box)(({ theme }) => ({
  width: '100%',
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down('md')]: {
    marginBottom: theme.spacing(2),
  },
}));

const StyledCheckboxItem = styled(Box)(({ theme }) => ({
  margin: theme.spacing(2, 0),
  padding: theme.spacing(2),
  background: '#f8f9ff',
  borderRadius: 10,
  border: '1px solid #e0e0e0',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: '#f0f2ff',
    borderColor: '#667eea',
  },
  '& .MuiFormControlLabel-label': {
    fontSize: '0.95rem',
    lineHeight: 1.4,
    [theme.breakpoints.down('md')]: {
      fontSize: '0.9rem',
    },
    [theme.breakpoints.down('sm')]: {
      fontSize: '0.55rem',
      fontWeight: 600,
      lineHeight: 0.6,
    },

  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5),
    margin: theme.spacing(1.5, 0),
  },
}));

const PrivacyNotice = styled(Box)(({ theme }) => ({
  background: '#e8f4fd',
  border: '1px solid #bee5eb',
  borderRadius: 10,
  padding: theme.spacing(3),
  margin: theme.spacing(3, 0),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    margin: theme.spacing(2, 0),
  },
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: theme.spacing(2, 5),
  borderRadius: 50,
  fontSize: 18,
  fontWeight: 600,
  boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 15px 30px rgba(102, 126, 234, 0.4)',
  },
  '&:active': {
    transform: 'translateY(-1px)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5, 4),
    fontSize: 16,
  },
}));

const AddExperienceButton = styled(Button)(({ theme }) => ({
  background: 'transparent',
  color: '#667eea',
  border: '2px solid #667eea',
  padding: theme.spacing(1.5, 3),
  borderRadius: 25,
  fontSize: 14,
  fontWeight: 500,
  marginBottom: theme.spacing(3),
  '&:hover': {
    background: '#667eea',
    color: 'white',
    transform: 'translateY(-2px)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1, 2),
    fontSize: 12,
  },
}));

const ExperienceCard = styled(Box)(({ theme }) => ({
  background: '#f8f9ff',
  border: '1px solid #e0e0e0',
  borderRadius: 15,
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  position: 'relative',
  transition: 'all 0.3s ease',
  '&:hover': {
    borderColor: '#667eea',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.1)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

const RemoveButton = styled(Button)(({ theme }) => ({
  position: 'absolute',
  top: theme.spacing(1),
  right: theme.spacing(1),
  minWidth: 'auto',
  width: 32,
  height: 32,
  borderRadius: '50%',
  color: '#ff4444',
  '&:hover': {
    background: '#ff4444',
    color: 'white',
  },
}));

const EmployeeOnboardingForm = () => {
  // Available skills options
  const availableSkills = [
    'JavaScript', 'Python', 'Java', 'C++', 'React', 'Angular', 'Vue.js', 'Node.js',
    'Express.js', 'Django', 'Flask', 'Spring Boot', 'HTML/CSS', 'TypeScript',
    'SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Kubernetes',
    'AWS', 'Azure', 'Google Cloud', 'Git', 'Jenkins', 'CI/CD', 'Agile/Scrum',
    'Project Management', 'Team Leadership', 'Communication', 'Problem Solving',
    'Data Analysis', 'Machine Learning', 'AI', 'DevOps', 'Testing', 'UI/UX Design',
    'Graphic Design', 'Digital Marketing', 'SEO', 'Content Writing', 'Sales',
    'Customer Service', 'Finance', 'Accounting', 'HR Management', 'Operations'
  ];

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    employeeId: '',
    address: '',
    country: '',
    position: '',
    department: '',
    company: '',
    startDate: '',
    endDate: '',
    reportingManager: '',
    education: '',
    previousExperience: '',
    skills: [],
    additionalExperiences: [],
    educationInstitution: '',
    educationDegree: '',
    educationStartDate: '',
    educationEndDate: '',
    educationPercentage: '',
    educationField: '',
    emergencyName: '',
    emergencyRelationship: '',
    emergencyPhone: '',
    emergencyEmail: '',
    workLocation: '',
    workSchedule: '',
    specialRequirements: '',
    certifications: '',
    resumeUpload: null,
    coverLetterUpload: null,
    portfolioLink: '',
    linkedinUrl: '',
    githubUrl: '',
    howDidYouHear: '',
    policies: {
      handbook: false,
      codeOfConduct: false,
      confidentiality: false,
      safety: false,
      dataProtection: false,
    },
    dataConsent: false,
  });

  const [errors, setErrors] = useState({});
  const [progress, setProgress] = useState(0);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [showScreening, setShowScreening] = useState(false);

  // Validation rules
  const validateField = (name, value) => {
    const newErrors = { ...errors };

    switch (name) {
      case 'firstName':
      case 'lastName':
        if (!value.trim()) {
          newErrors[name] = 'This field is required';
        } else if (value.trim().length < 2) {
          newErrors[name] = 'Must be at least 2 characters';
        } else {
          delete newErrors[name];
        }
        break;

      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) {
          newErrors[name] = 'Email is required';
        } else if (!emailRegex.test(value)) {
          newErrors[name] = 'Please enter a valid email address';
        } else {
          delete newErrors[name];
        }
        break;

      case 'phone':
      case 'emergencyPhone':
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!value.trim()) {
          newErrors[name] = 'Phone number is required';
        } else if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
          newErrors[name] = 'Please enter a valid phone number';
        } else {
          delete newErrors[name];
        }
        break;

      case 'dateOfBirth':
        if (!value) {
          newErrors[name] = 'This field is required';
        } else {
          const selectedDate = new Date(value);
          const today = new Date();
          if (selectedDate >= today) {
            newErrors[name] = 'Date of birth must be in the past';
          } else {
            delete newErrors[name];
          }
        }
        break;

      case 'startDate':
        if (!value) {
          newErrors[name] = 'This field is required';
        } else {
          delete newErrors[name];
          // Check if end date exists and is earlier than start date
          if (formData.endDate) {
            const startDate = new Date(value);
            const endDate = new Date(formData.endDate);
            if (endDate < startDate) {
              newErrors.endDate = 'End date cannot be earlier than start date';
            } else {
              delete newErrors.endDate;
            }
          }
        }
        break;

      case 'endDate':
        if (!value) {
          newErrors[name] = 'This field is required';
        } else {
          const endDate = new Date(value);
          const startDate = new Date(formData.startDate);
          if (formData.startDate && endDate < startDate) {
            newErrors[name] = 'End date cannot be earlier than start date';
          } else {
            delete newErrors[name];
          }
        }
        break;

      case 'address':
        if (!value.trim()) {
          newErrors[name] = 'Address is required';
        } else if (value.trim().length < 10) {
          newErrors[name] = 'Please provide a complete address';
        } else {
          delete newErrors[name];
        }
        break;

      case 'position':
      case 'department':
      case 'education':
      case 'emergencyName':
      case 'emergencyRelationship':
      case 'workLocation':
      case 'workSchedule':
        if (!value.trim()) {
          newErrors[name] = 'This field is required';
        } else {
          delete newErrors[name];
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      if (name === 'dataConsent') {
        setFormData(prev => ({ ...prev, [name]: checked }));
      } else {
        setFormData(prev => ({
          ...prev,
          policies: { ...prev.policies, [name]: checked }
        }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
      validateField(name, value);
    }
  };

  // Add new experience
  const addExperience = () => {
    const newExperience = {
      id: Date.now(),
      yearsOfExperience: '',
      department: '',
      position: '',
      startDate: '',
      endDate: '',
      previousExperience: ''
    };
    setFormData(prev => ({
      ...prev,
      additionalExperiences: [...prev.additionalExperiences, newExperience]
    }));
  };

  // Remove experience
  const removeExperience = (id) => {
    setFormData(prev => ({
      ...prev,
      additionalExperiences: prev.additionalExperiences.filter(exp => exp.id !== id)
    }));
  };

  // Handle additional experience input changes
  const handleAdditionalExperienceChange = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      additionalExperiences: prev.additionalExperiences.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  // Calculate progress
  useEffect(() => {
    const requiredFields = [
      'firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'address',
      'position', 'department', 'startDate'
    ];

    const requiredPolicies = ['codeOfConduct', 'confidentiality', 'safety', 'dataProtection'];

    const filledFields = requiredFields.filter(field => formData[field]?.trim()).length;
    const checkedPolicies = requiredPolicies.filter(policy => formData.policies[policy]).length;
    const dataConsentChecked = formData.dataConsent ? 1 : 0;

    const totalRequired = requiredFields.length + requiredPolicies.length + 1;
    const totalFilled = filledFields + checkedPolicies + dataConsentChecked;

    setProgress((totalFilled / totalRequired) * 100);
  }, [formData]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all required fields
    const requiredFields = [
      'firstName', 'lastName', 'email', 'phone', 'dateOfBirth', 'address',
      'position', 'department', 'startDate', 'endDate', 'company', 'yearsOfExperience',
      'educationInstitution', 'educationDegree', 'educationPercentage'
    ];

    let hasErrors = false;
    const newErrors = { ...errors };

    // Validate each required field
    requiredFields.forEach(field => {
      if (!formData[field] || (typeof formData[field] === 'string' && !formData[field].trim())) {
        newErrors[field] = 'This field is required';
        hasErrors = true;
      }
    });

    // Validate country selection
    if (!formData.country) {
      newErrors.country = 'Please select a country';
      hasErrors = true;
    }

    // Validate resume upload
    if (!formData.resumeUpload) {
      newErrors.resumeUpload = 'Resume upload is required';
      hasErrors = true;
    }

    // Check required policies - these don't exist in the current form, so removing this validation
    // const requiredPolicies = ['codeOfConduct', 'confidentiality', 'safety', 'dataProtection'];
    // const uncheckedPolicies = requiredPolicies.filter(policy => !formData.policies[policy]);

    // if (uncheckedPolicies.length > 0) {
    //   newErrors.policies = 'Please acknowledge all required policies';
    //   hasErrors = true;
    // }

    // if (!formData.dataConsent) {
    //   newErrors.dataConsent = 'Data consent is required';
    //   hasErrors = true;
    // }

    // Update errors state
    setErrors(newErrors);

    if (hasErrors) {
      // Scroll to first error field
      const firstErrorField = document.querySelector('.Mui-error input, .Mui-error .MuiSelect-select');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstErrorField.focus();
      }
      return;
    }

    // Show screening questions
    setShowScreening(true);
  };

  // Get job role based on position
  const getJobRole = () => {
    const position = formData.position.toLowerCase();
    if (position.includes('intern')) return 'intern';
    if (position.includes('plc') || position.includes('automation')) return 'plc';
    if (position.includes('junior') && position.includes('developer')) return 'junior_developer';
    if (position.includes('senior') && position.includes('developer')) return 'senior_developer';
    if (position.includes('project') && position.includes('manager')) return 'project_manager';
    if (position.includes('data') && position.includes('scientist')) return 'data_scientist';
    
    // Default fallback based on department
    if (formData.department === 'engineering') return 'junior_developer';
    return 'intern'; // Default fallback
  };

  // Handle going back from screening to form
  const handleBackToForm = () => {
    setShowScreening(false);
  };

  // Handle final submission from screening page
  const handleFinalSubmit = (completeData) => {
    console.log('Complete application data:', completeData);
    setSubmitSuccess(true);

    // Reset form after successful submission
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowScreening(false);
      // In a real app, you might redirect or reset the form
    }, 3000);
  };

  // Show screening page if form is completed
  if (showScreening) {
    return (
      <ScreeningPage
        jobRole={getJobRole()}
        onBack={handleBackToForm}
        onSubmit={handleFinalSubmit}
        formData={formData}
      />
    );
  }

  return (
    <StyledContainer maxWidth={true}>
      <StyledPaper elevation={0}>
        <HeaderBox>
          <Box>
            <img src={logo} alt="logo" width="50%" height="auto"  style={{maxWidth:"400px"}}/>

          </Box>
          <Typography
            variant="h6"
            sx={{
              opacity: 0.9,
              '@media (max-width: 960px)': {
                fontSize: '1.1rem',
              },
              '@media (max-width: 600px)': {
                fontSize: '1rem',
              },
            }}
          >
            Job Application Form
          </Typography>
        </HeaderBox>

        {/* <Box sx={{ px: 2 }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 4,
              borderRadius: 2,
              backgroundColor: '#e0e0e0',
              '& .MuiLinearProgress-bar': {
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }
            }}
          />
        </Box> */}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            p: 5,
            '@media (max-width: 960px)': {
              p: 3,
            },
            '@media (max-width: 600px)': {
              p: "15px 10px",
            },
          }}
        >
          {submitSuccess && (
            <Alert severity="success" sx={{ mb: 3 }}>
              Thank you! Your application form has been submitted successfully. Team will review your information and contact you soon.
            </Alert>
          )}


          {/* Section 0: Job Information */}
          <SectionBox>
              <JobDecriptions jobRole={formData.country} />
          </SectionBox>



          {/* Section 1: Personal Information */}
          <SectionBox>
            <SectionTitle variant="h4">1. Personal Information</SectionTitle>
            <SectionDescription>
              Please provide your basic personal details. All information marked with * is required.
            </SectionDescription>

            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required
                  error={!!errors.firstName}
                  helperText={errors.firstName}
                  variant="outlined"
                />
              </FormField>
              <FormField>
                <TextField
                  fullWidth
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required
                  error={!!errors.lastName}
                  helperText={errors.lastName}
                  variant="outlined"
                />
              </FormField>
            </FormRow>

            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  error={!!errors.email}
                  helperText={errors.email || "This will be your primary work email"}
                  variant="outlined"
                />
              </FormField>
              <FormField>
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  error={!!errors.phone}
                  helperText={errors.phone}
                  variant="outlined"
                />
              </FormField>
            </FormRow>

            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="Date of Birth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  required
                  error={!!errors.dateOfBirth}
                  helperText={errors.dateOfBirth}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                  inputProps={{
                    style: { cursor: 'pointer' }
                  }}
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                />
              </FormField>
              <FormField>
                <FormControl fullWidth required error={!!errors.country}>
                  <InputLabel>Country</InputLabel>
                  <Select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    label="Country"
                  >
                    <MenuItem value="">Select Country</MenuItem>
                    <MenuItem value="united_states">United States</MenuItem>
                    <MenuItem value="canada">Canada</MenuItem>
                    <MenuItem value="united_kingdom">United Kingdom</MenuItem>
                    <MenuItem value="australia">Australia</MenuItem>
                    <MenuItem value="germany">Germany</MenuItem>
                    <MenuItem value="france">France</MenuItem>
                    <MenuItem value="japan">Japan</MenuItem>
                    <MenuItem value="india">India</MenuItem>
                    <MenuItem value="china">China</MenuItem>
                    <MenuItem value="brazil">Brazil</MenuItem>
                    <MenuItem value="mexico">Mexico</MenuItem>
                    <MenuItem value="south_africa">South Africa</MenuItem>
                    <MenuItem value="netherlands">Netherlands</MenuItem>
                    <MenuItem value="sweden">Sweden</MenuItem>
                    <MenuItem value="norway">Norway</MenuItem>
                    <MenuItem value="denmark">Denmark</MenuItem>
                    <MenuItem value="finland">Finland</MenuItem>
                    <MenuItem value="switzerland">Switzerland</MenuItem>
                    <MenuItem value="austria">Austria</MenuItem>
                    <MenuItem value="belgium">Belgium</MenuItem>
                    <MenuItem value="italy">Italy</MenuItem>
                    <MenuItem value="spain">Spain</MenuItem>
                    <MenuItem value="portugal">Portugal</MenuItem>
                    <MenuItem value="ireland">Ireland</MenuItem>
                    <MenuItem value="new_zealand">New Zealand</MenuItem>
                    <MenuItem value="singapore">Singapore</MenuItem>
                    <MenuItem value="south_korea">South Korea</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                  {errors.country && <FormHelperText>{errors.country}</FormHelperText>}
                </FormControl>
              </FormField>

            </FormRow>

            <FullWidthField>
              <TextField
                fullWidth
                label="Home Address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                error={!!errors.address}
                helperText={errors.address}
                variant="outlined"
                multiline
                rows={3}
                placeholder="Full address including street, city, state, and postal code"
              />
            </FullWidthField>
          </SectionBox>

          {/* Section 2: Professional Experience */}
          <SectionBox>
            <SectionTitle variant="h4">2. Professional Experience</SectionTitle>
            <SectionDescription>
              Tell us about your professional experience and qualifications.
            </SectionDescription>

            <FullWidthField>
              <FormControl fullWidth>
                <InputLabel>Technical Skills & Competencies</InputLabel>
                <Select
                  multiple
                  name="skills"
                  value={formData.skills}
                  onChange={handleInputChange}
                  input={<OutlinedInput label="Technical Skills & Competencies" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip
                          key={value}
                          label={value}
                          size="small"
                          sx={{
                            backgroundColor: '#667eea',
                            color: 'white',
                            '& .MuiChip-deleteIcon': {
                              color: 'white',
                            },
                          }}
                        />
                      ))}
                    </Box>
                  )}
                  MenuProps={{
                    PaperProps: {
                      style: {
                        maxHeight: 300,
                        width: 250,
                      },
                    },
                  }}
                >
                  {availableSkills.map((skill) => (
                    <MenuItem key={skill} value={skill}>
                      <Checkbox checked={formData.skills.indexOf(skill) > -1} />
                      <Typography variant="body2">{skill}</Typography>
                    </MenuItem>
                  ))}
                </Select>
                <FormHelperText>
                  Select all skills that apply to your experience and expertise
                </FormHelperText>
              </FormControl>
            </FullWidthField>

            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="Years of Experience"
                  name="yearsOfExperience"
                  type="number"
                  value={formData.yearsOfExperience}
                  onChange={handleInputChange}
                  required
                  error={!!errors.yearsOfExperience}
                  helperText={errors.yearsOfExperience}
                  variant="outlined"
                />
              </FormField>
              <FormField>
                <FormControl fullWidth required error={!!errors.department}>
                  <InputLabel>Department</InputLabel>
                  <Select
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    label="Department"
                  >
                    <MenuItem value="">Select Department</MenuItem>
                    <MenuItem value="engineering">Technology</MenuItem>
                    <MenuItem value="marketing">Marketing</MenuItem>
                    <MenuItem value="sales">Sales</MenuItem>
                    <MenuItem value="hr">Human Resources</MenuItem>
                    <MenuItem value="finance">Finance</MenuItem>
                    <MenuItem value="operations">Operations</MenuItem>
                    <MenuItem value="design">Design</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                  {errors.department && <FormHelperText>{errors.department}</FormHelperText>}
                </FormControl>
              </FormField>
            </FormRow>
            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="Position"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  required
                  error={!!errors.position}
                  helperText={errors.position}
                  variant="outlined"
                />
              </FormField>
              <FormField>
                <TextField
                  fullWidth
                  label="Company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                  error={!!errors.company}
                  helperText={errors.company}
                  variant="outlined"
                />
              </FormField>
            </FormRow>

            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="Start Date"
                  name="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  required
                  error={!!errors.startDate}
                  helperText={errors.startDate}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                  inputProps={{
                    style: { cursor: 'pointer' }
                  }}
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                />
              </FormField>
              <FormField>
                <TextField
                  fullWidth
                  label="End Date"
                  name="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  required
                  error={!!errors.endDate}
                  helperText={errors.endDate}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                  inputProps={{
                    style: { cursor: 'pointer' }
                  }}
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                />
              </FormField>
            </FormRow>



            <FullWidthField>
              <TextField
                fullWidth
                label="Previous Work Experience"
                name="previousExperience"
                value={formData.previousExperience}
                onChange={handleInputChange}
                variant="outlined"
                multiline
                rows={4}
                placeholder="Brief summary of your previous work experience and key skills"
              />
            </FullWidthField>
            {/* Additional Experience Cards */}
            {formData.additionalExperiences.map((experience, index) => (
              <ExperienceCard key={experience.id}>
                <RemoveButton onClick={() => removeExperience(experience.id)}>
                  ×
                </RemoveButton>

                <Typography variant="h6" sx={{ color: '#667eea', textAlign: 'left', mb: 2, pr: 5 }}>
                  Experience :{index + 2}
                </Typography>

                <FormRow>
                  <FormField>
                    <TextField
                      fullWidth
                      label="Years of Experience"
                      type="number"
                      value={experience.yearsOfExperience}
                      onChange={(e) => handleAdditionalExperienceChange(experience.id, 'yearsOfExperience', e.target.value)}
                      variant="outlined"
                    />
                  </FormField>
                  <FormField>
                    <FormControl fullWidth>
                      <InputLabel>Department</InputLabel>
                      <Select
                        value={experience.department}
                        onChange={(e) => handleAdditionalExperienceChange(experience.id, 'department', e.target.value)}
                        label="Department"
                      >
                        <MenuItem value="">Select Department</MenuItem>
                        <MenuItem value="engineering">Engineering</MenuItem>
                        <MenuItem value="marketing">Marketing</MenuItem>
                        <MenuItem value="sales">Sales</MenuItem>
                        <MenuItem value="hr">Human Resources</MenuItem>
                        <MenuItem value="finance">Finance</MenuItem>
                        <MenuItem value="operations">Operations</MenuItem>
                        <MenuItem value="design">Design</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  </FormField>
                </FormRow>

                <FormRow>
                  <FormField>
                    <TextField
                      fullWidth
                      label="Position"
                      value={experience.position}
                      onChange={(e) => handleAdditionalExperienceChange(experience.id, 'position', e.target.value)}
                      variant="outlined"
                    />
                  </FormField>
                  <FormField>
                    <TextField
                      fullWidth
                      label="Company"
                      name="company"
                      value={experience.company}
                      onChange={(e) => handleAdditionalExperienceChange(experience.id, 'company', e.target.value)}
                      variant="outlined"
                    />
                  </FormField>
                </FormRow>

                <FormRow>
                  <FormField>
                    <TextField
                      fullWidth
                      label="Start Date"
                      type="date"
                      value={experience.startDate}
                      onChange={(e) => handleAdditionalExperienceChange(experience.id, 'startDate', e.target.value)}
                      variant="outlined"
                      InputLabelProps={{ shrink: true }}
                      inputProps={{
                        style: { cursor: 'pointer' }
                      }}
                      onClick={(e) => e.target.showPicker && e.target.showPicker()}
                    />
                  </FormField>
                  <FormField>
                    <TextField
                      fullWidth
                      label="End Date"
                      type="date"
                      value={experience.endDate}
                      onChange={(e) => handleAdditionalExperienceChange(experience.id, 'endDate', e.target.value)}
                      variant="outlined"
                      InputLabelProps={{ shrink: true }}
                      inputProps={{
                        style: { cursor: 'pointer' }
                      }}
                      onClick={(e) => e.target.showPicker && e.target.showPicker()}
                    />
                  </FormField>
                </FormRow>

                <FullWidthField>
                  <TextField
                    fullWidth
                    label="Work Experience Description"
                    value={experience.previousExperience}
                    onChange={(e) => handleAdditionalExperienceChange(experience.id, 'previousExperience', e.target.value)}
                    variant="outlined"
                    multiline
                    rows={3}
                    placeholder="Describe your role, responsibilities, and achievements in this position"
                  />
                </FullWidthField>
              </ExperienceCard>
            ))}

            {/* Add More Experience Button */}
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <AddExperienceButton onClick={addExperience}>
                + Add More Experience
              </AddExperienceButton>
            </Box>

          </SectionBox>

          {/* Section 3: Emergency Contact */}
          <SectionBox>
            <SectionTitle variant="h4">3. Education Information</SectionTitle>
            <SectionDescription>
              Please provide details of your most recent education.
            </SectionDescription>

            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="School/University Name"
                  name="educationInstitution"
                  value={formData.educationInstitution}
                  onChange={handleInputChange}
                  required
                  error={!!errors.educationInstitution}
                  helperText={errors.educationInstitution}
                  variant="outlined"
                />
              </FormField>
              <FormField>
                <FormControl fullWidth required error={!!errors.educationDegree}>
                  <InputLabel>Degree</InputLabel>
                  <Select
                    name="educationDegree"
                    value={formData.educationDegree}
                    onChange={handleInputChange}
                    label="Degree"
                  >
                    <MenuItem value="">Select Degree</MenuItem>
                    <MenuItem value="high_school">School</MenuItem>
                    {/* <MenuItem value="associate">Associate's Degree</MenuItem> */}
                    <MenuItem value="bachelor">Bachelor's Degree</MenuItem>
                    <MenuItem value="master">Master's Degree</MenuItem>
                    <MenuItem value="doctorate">Doctorate</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                  </Select>
                  {errors.emergencyRelationship && <FormHelperText>{errors.emergencyRelationship}</FormHelperText>}
                </FormControl>
              </FormField>
            </FormRow>
            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="Start Date"
                  type="date"
                  name="educationStartDate"
                  value={formData.educationStartDate}
                  onChange={handleInputChange}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                  inputProps={{
                    style: { cursor: 'pointer' }
                  }}
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                />
              </FormField>
              <FormField>
                <TextField
                  fullWidth
                  label="End Date"
                  type="date"
                  name="educationEndDate"
                  value={formData.educationEndDate}
                  onChange={handleInputChange}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                  inputProps={{
                    style: { cursor: 'pointer' }
                  }}
                  onClick={(e) => e.target.showPicker && e.target.showPicker()}
                />
              </FormField>
            </FormRow>

            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="Percentage/Grade"
                  name="educationPercentage"
                  type="text"
                  value={formData.educationPercentage}
                  onChange={handleInputChange}
                  required
                  error={!!errors.educationPercentage}
                  helperText={errors.educationPercentage}
                  variant="outlined"
                />
              </FormField>
              <FormField>
                <TextField
                  fullWidth
                  label="Course/Field of Study"
                  name="educationField"
                  type="text"
                  value={formData.educationField}
                  onChange={handleInputChange}
                  variant="outlined"
                />
              </FormField>
            </FormRow>
          </SectionBox>

          {/* Section 4: Additional Sections */}
          <SectionBox>
            <SectionTitle variant="h4">4. Additional Sections</SectionTitle>
            <SectionDescription>
              Upload documents and provide additional information to support your application.
            </SectionDescription>

            {/* Resume Upload */}
            <FullWidthField>
              <TextField
                fullWidth
                required
                label="Resume Upload"
                name="resumeUpload"
                type="file"
                onChange={handleInputChange}
                variant="outlined"
                InputLabelProps={{ shrink: true }}
                inputProps={{ accept: '.pdf,.doc,.docx' }}
              // helperText="Upload your complete resume (PDF, DOC, or DOCX format)"
              />
            </FullWidthField>

            {/* Cover Letter Upload */}
            <FullWidthField>
              <TextField
                fullWidth
                label="Cover Letter Upload"
                name="coverLetterUpload"
                type="file"
                onChange={handleInputChange}
                variant="outlined"
                InputLabelProps={{ shrink: true }}
                inputProps={{ accept: '.pdf,.doc,.docx' }}
              // helperText="Upload your cover letter expressing your intent and motivation"
              />
            </FullWidthField>

            {/* Portfolio Link */}
            <FullWidthField>
              <TextField
                fullWidth
                label="Portfolio Link"
                name="portfolioLink"
                type="url"
                value={formData.portfolioLink}
                onChange={handleInputChange}
                variant="outlined"
                placeholder="https://your-portfolio.com"
              // helperText="For designers, developers, and marketers - showcase your work"
              />
            </FullWidthField>

            {/* LinkedIn/GitHub URLs */}
            <FormRow>
              <FormField>
                <TextField
                  fullWidth
                  label="LinkedIn Profile URL"
                  name="linkedinUrl"
                  type="url"
                  value={formData.linkedinUrl}
                  onChange={handleInputChange}
                  variant="outlined"
                  placeholder="https://linkedin.com/in/yourprofile"
                // helperText="Your professional LinkedIn profile"
                />
              </FormField>
              <FormField>
                <TextField
                  fullWidth
                  label="GitHub Profile URL"
                  name="githubUrl"
                  type="url"
                  value={formData.githubUrl}
                  onChange={handleInputChange}
                  variant="outlined"
                  placeholder="https://github.com/yourusername"
                // helperText="Your GitHub profile (for technical roles)"
                />
              </FormField>
            </FormRow>

            {/* How did you hear about this job */}
            <FullWidthField>
              <FormControl fullWidth>
                <InputLabel>How did you hear about this job?</InputLabel>
                <Select
                  name="howDidYouHear"
                  value={formData.howDidYouHear}
                  onChange={handleInputChange}
                  label="How did you hear about this job?"
                >
                  <MenuItem value="">Select Source</MenuItem>
                  <MenuItem value="company_website">Company Website</MenuItem>
                  <MenuItem value="job_board">Job Board (Indeed, LinkedIn, etc.)</MenuItem>
                  <MenuItem value="social_media">Social Media</MenuItem>
                  <MenuItem value="referral">Employee Referral</MenuItem>
                  <MenuItem value="recruiter">Recruiter</MenuItem>
                  <MenuItem value="career_fair">Career Fair</MenuItem>
                  <MenuItem value="university">University/College</MenuItem>
                  <MenuItem value="google_search">Google Search</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
                <FormHelperText>
                  {/* Help us track our marketing sources and improve our recruitment process */}
                </FormHelperText>
              </FormControl>
            </FullWidthField>
          </SectionBox>

         

          <Divider sx={{ my: 4 }} />

          <Box sx={{ textAlign: 'center' }}>
            <SubmitButton type="submit" size="large">
              Next
            </SubmitButton>
            <Typography variant="body2" sx={{ mt: 2, color: '#666' }}>
              By submitting this form, you confirm that all information provided is accurate and complete.
            </Typography>
          </Box>
        </Box>
      </StyledPaper>
    </StyledContainer>
  );
};

export default EmployeeOnboardingForm;