import React, { useState } from 'react';
import './form.css';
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
import logo from '../assets/LOGO.png'; // Adjust the path to your logo image


// 1️⃣ Job Role → Job Title mapping
const jobTitleMap = {
  plc: 'PLC Programmer',
  intern: 'Intern',
  junior_developer: 'Junior Developer',
  senior_developer: 'Senior Developer',
  project_manager: 'Project Manager',
  data_scientist: 'Data Scientist'
};

const ScreeningPage = ({ jobRole, formData: applicationFormData, onBack, onSubmit }) => {
  // Helper function to get job title from form data or job role
   const displayTitle = jobTitleMap[jobRole.value] || 'Position';

  const [screeningFormData, setScreeningFormData] = useState({
    // Q&A Questions
    availability: '',
    techKnowledge: '',
    projectsLink: '',
    workSetup: '',
    fullTimeRole: '',
    stipendComfort: '',

    // Company Policies Acknowledgment
    employeeHandbook: false,
    codeOfConduct: false,
    confidentiality: false,
    workplaceSafety: false,
    dataProtection: false,
    personalDataConsent: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setScreeningFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing/selecting
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    // Clear submit error when user makes changes
    if (submitError) {
      setSubmitError('');
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate Q&A questions
    if (!screeningFormData.availability) newErrors.availability = 'Please select your availability status';
    if (!screeningFormData.techKnowledge) newErrors.techKnowledge = 'Please indicate your technical knowledge';
    if (!screeningFormData.workSetup) newErrors.workSetup = 'Please confirm your work setup';
    if (!screeningFormData.fullTimeRole) newErrors.fullTimeRole = 'Please indicate your interest in full-time role';
    if (!screeningFormData.stipendComfort) newErrors.stipendComfort = 'Please confirm your comfort with the stipend';

    // Validate URL format if provided
    if (screeningFormData.projectsLink && screeningFormData.projectsLink.trim()) {
      try {
        new URL(screeningFormData.projectsLink);
      } catch {
        newErrors.projectsLink = 'Please enter a valid URL';
      }
    }

    // Validate required company policies (only the ones that are not commented out)
    if (!screeningFormData.employeeHandbook) newErrors.employeeHandbook = 'You must acknowledge the Employee Handbook';
    if (!screeningFormData.codeOfConduct) newErrors.codeOfConduct = 'You must acknowledge the Code of Conduct';
    if (!screeningFormData.personalDataConsent) newErrors.personalDataConsent = 'You must consent to personal data processing';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitToBackend = async (data) => {
    // Simulate API call - replace with your actual backend endpoint
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate random success/failure for demo
        if (Math.random() > 0.1) { // 90% success rate
          resolve({ success: true, id: Date.now() });
        } else {
          reject(new Error('Network error. Please try again.'));
        }
      }, 2000); // 2 second delay to show loading state
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Clear previous submit error
    setSubmitError('');

    if (!validateForm()) {
      // Scroll to first error
      const firstErrorElement = document.querySelector('.form-group span[style*="color: #e74c3c"]');
      if (firstErrorElement) {
        firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Prepare data for submission
      const submissionData = {
        ...screeningFormData,
        applicationFormData,
        jobRole,
        submittedAt: new Date().toISOString(),
        userAgent: navigator.userAgent,
        timestamp: Date.now()
      };

      console.log('Submitting form data:', submissionData);

      // Submit to backend
      const response = await submitToBackend(submissionData);

      console.log('Submission successful:', response);

      // Store submission ID for reference
      localStorage.setItem('screeningSubmissionId', response.id);

      setIsSubmitted(true);

    } catch (error) {
      console.error('Submission failed:', error);
      setSubmitError(error.message || 'An error occurred while submitting your application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    setSubmitError('');
    setIsSubmitting(false);
  };

  // Get the job title for dynamic display
  // const jobTitle = getJobTitle();

  if (isSubmitted) {
    return (
      <div className="onboarding-container">
        <div className="onboarding-card">
          <div className="header">
            <h1>{displayTitle} Application Submitted!</h1>
            <p style={{ color: '#e2e2e2ff', fontSize: '1.1rem' }}>
              Thank you for completing the {displayTitle.toLowerCase()} screening. We'll review your application and get back to you soon.
            </p>
            {/* <div style={{ 
              marginTop: '20px', 
              padding: '15px', 
              backgroundColor: '#f0f8ff', 
              borderRadius: '8px',
              border: '1px solid #667eea'
            }}>
              <p style={{ margin: '0', fontSize: '0.9rem', color: '#555' }}>
                <strong>Reference ID:</strong> {localStorage.getItem('screeningSubmissionId')}
              </p>
              <p style={{ margin: '8px 0 0 0', fontSize: '0.85rem', color: '#666' }}>
                Please save this reference ID for your records.
              </p>
            </div> */}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        <div className="header">
          <Box>
            <img src={logo} alt="logo" width="50%" height="auto" style={{ maxWidth: "400px" }} />

          </Box>
          <h1>{jobRole} Screening Q&A</h1>
          {/* <p style={{ color: '#666', fontSize: '1rem' }}>
            Please answer all questions honestly to help us understand your suitability for the {jobTitle.toLowerCase()} program.
          </p> */}
        </div>

        <Box  sx={{ padding: '20px 40px ',
           '@media (max-width: 960px)': {
                padding: '20px 30px ',
              },
              '@media (max-width: 600px)': {
                padding: '15px 10px '
              },
         }} >

          <form onSubmit={handleSubmit}>
            {/* Q&A Questions Section */}
            <div className="step-content" style={{ textAlign: 'left' }}>
              <h2 style={{ textAlign: 'left' }}>Screening Questions</h2>
              <p style={{ textAlign: 'left' }}>Please answer the following questions about your availability and qualifications.</p>

              {/* Question 1: Availability */}
              <div className="form-group">
                <label style={{
                  display: 'block',
                  textAlign: 'left',
                  marginBottom: '12px',
                  fontSize: '1rem',
                  lineHeight: '1.5'
                }}>
                  Are you available to join the  full-time (remotely) for the next 3–6 months? *
                </label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="availability"
                      value="yes"
                      checked={screeningFormData.availability === 'yes'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>Yes</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="availability"
                      value="no"
                      checked={screeningFormData.availability === 'no'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>No</span>
                  </label>
                </div>
                {errors.availability && <span style={{ color: '#e74c3c', fontSize: '0.9rem', display: 'block', textAlign: 'left', marginTop: '8px' }}>{errors.availability}</span>}
              </div>

              {/* Question 2: Technical Knowledge */}
              <div className="form-group">
                <label style={{
                  display: 'block',
                  textAlign: 'left',
                  marginBottom: '12px',
                  fontSize: '1rem',
                  lineHeight: '1.5'
                }}>
                  Do you have basic knowledge or working experience with tools/tech relevant to your domain (e.g., React, Node, Figma, Android Studio)? *
                </label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="techKnowledge"
                      value="yes"
                      checked={screeningFormData.techKnowledge === 'yes'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>Yes</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="techKnowledge"
                      value="no"
                      checked={screeningFormData.techKnowledge === 'no'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>No</span>
                  </label>
                </div>
                {errors.techKnowledge && <span style={{ color: '#e74c3c', fontSize: '0.9rem', display: 'block', textAlign: 'left', marginTop: '8px' }}>{errors.techKnowledge}</span>}
              </div>

              {/* Question 3: Projects */}
              <div className="form-group">
                <label>
                  Have you worked on any personal or academic projects? If yes, please share the link
                </label>
                <input
                className='git-input'
                  style={{ width: '95%' }}
                  type="url"
                  name="projectsLink"
                  value={screeningFormData.projectsLink}
                  onChange={handleInputChange}
                  placeholder="GitHub/portfolio URL (optional)"
                  disabled={isSubmitting}
                />
                <small style={{ color: '#666', fontSize: '0.85rem' }}>
                  Please provide a link to your GitHub profile, portfolio, or project repository
                </small>
                {errors.projectsLink && <span style={{ color: '#e74c3c', fontSize: '0.9rem', display: 'block', textAlign: 'left', marginTop: '8px' }}>{errors.projectsLink}</span>}
              </div>

              {/* Question 4: Work Setup */}
              <div className="form-group">
                <label>
                  Do you have a working laptop, reliable internet connection, and a quiet workspace at home? *
                </label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="workSetup"
                      value="yes"
                      checked={screeningFormData.workSetup === 'yes'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>Yes</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="workSetup"
                      value="no"
                      checked={screeningFormData.workSetup === 'no'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>No</span>
                  </label>
                </div>
                {errors.workSetup && <span style={{ color: '#e74c3c', fontSize: '0.9rem' }}>{errors.workSetup}</span>}
              </div>

              {/* Question 5: Full-time Role */}
              <div className="form-group">
                <label>
                  Are you open to a full-time role after the {displayTitle.toLowerCase()} if performance is good? *
                </label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="fullTimeRole"
                      value="yes"
                      checked={screeningFormData.fullTimeRole === 'yes'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>Yes</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="fullTimeRole"
                      value="no"
                      checked={screeningFormData.fullTimeRole === 'no'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>No</span>
                  </label>
                </div>
                {errors.fullTimeRole && <span style={{ color: '#e74c3c', fontSize: '0.9rem' }}>{errors.fullTimeRole}</span>}
              </div>

              {/* Question 6: Stipend */}
              <div className="form-group">
                <label>
                  Are you comfortable with the monthly stipend of ₹5,000 – ₹8,000? *
                </label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="stipendComfort"
                      value="yes"
                      checked={screeningFormData.stipendComfort === 'yes'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>Yes</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="stipendComfort"
                      value="no"
                      checked={screeningFormData.stipendComfort === 'no'}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                    />
                    <span>No</span>
                  </label>
                </div>
                {errors.stipendComfort && <span style={{ color: '#e74c3c', fontSize: '0.9rem' }}>{errors.stipendComfort}</span>}
              </div>
            </div>

            {/* Section Divider */}
            <hr style={{
              border: 'none',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, #e0e0e0, transparent)',
              margin: '40px 0'
            }} />

            {/* Company Policies Section */}
            <div className="step-content" style={{ textAlign: 'left' }}>
              <h2 style={{ textAlign: 'left' }}>Company Policies Acknowledgment</h2>
              <p style={{ textAlign: 'left' }}>Please read and acknowledge the following company policies. All items are mandatory.</p>

              {/* Data Protection Notice */}
              <div style={{
                background: '#f8f9ff',
                border: '1px solid #667eea',
                borderRadius: '8px',
                padding: '16px',
                marginBottom: '25px',
                fontSize: '0.85rem',
                color: '#555'
              }}>
                <h4 style={{ color: '#333', marginBottom: '10px', fontSize: '0.95rem' }}>Data Protection Notice</h4>
                <p style={{ margin: '0', lineHeight: '1.5' }}>
                  By proceeding with this application, you acknowledge that your personal data will be processed
                  in accordance with our Privacy Policy and applicable data protection laws including GDPR where
                  applicable. Your data will be used solely for recruitment purposes and will be handled with
                  appropriate security measures.
                </p>
              </div>

              <div className="checkbox-group" style={{ gridTemplateColumns: '1fr', gap: '12px' }}>
                {/* Policy 1 */}
                <label className="checkbox-label" style={{
                  border: errors.employeeHandbook ? '2px solid #e74c3c' : '2px solid #e0e0e0',
                  backgroundColor: errors.employeeHandbook ? '#fdf2f2' : '#fafafa'
                }}>
                  <input
                    type="checkbox"
                    name="employeeHandbook"
                    checked={screeningFormData.employeeHandbook}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                  />
                  <span className="checkmark"></span>
                  I have received and understood the Employee Handbook and agree to comply with company policies and procedures. *
                </label>
                {errors.employeeHandbook && <span style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '-8px' }}>{errors.employeeHandbook}</span>}

                {/* Policy 2 */}
                <label className="checkbox-label" style={{
                  border: errors.codeOfConduct ? '2px solid #e74c3c' : '2px solid #e0e0e0',
                  backgroundColor: errors.codeOfConduct ? '#fdf2f2' : '#fafafa'
                }}>
                  <input
                    type="checkbox"
                    name="codeOfConduct"
                    checked={screeningFormData.codeOfConduct}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                  />
                  <span className="checkmark"></span>
                  I acknowledge and agree to the Company Code of Conduct and Ethics Policy. *
                </label>
                {errors.codeOfConduct && <span style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '-8px' }}>{errors.codeOfConduct}</span>}

                {/* Policy 6 */}
                <label className="checkbox-label" style={{
                  border: errors.personalDataConsent ? '2px solid #e74c3c' : '2px solid #e0e0e0',
                  backgroundColor: errors.personalDataConsent ? '#fdf2f2' : '#fafafa'
                }}>
                  <input
                    type="checkbox"
                    name="personalDataConsent"
                    checked={screeningFormData.personalDataConsent}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                  />
                  <span className="checkmark"></span>
                  I consent to the processing of my personal data as described in the Data Protection Notice above. *
                </label>
                {errors.personalDataConsent && <span style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '-8px' }}>{errors.personalDataConsent}</span>}
              </div>
            </div>

            {/* Submit Error Display */}
            {submitError && (
              <div style={{
                background: '#fdf2f2',
                border: '1px solid #e74c3c',
                borderRadius: '8px',
                padding: '16px',
                marginBottom: '20px',
                textAlign: 'center'
              }}>
                <p style={{ color: '#e74c3c', margin: '0 0 10px 0', fontWeight: '600' }}>
                  Submission Failed
                </p>
                <p style={{ color: '#666', margin: '0 0 15px 0', fontSize: '0.9rem' }}>
                  {submitError}
                </p>
                <button
                  type="button"
                  onClick={handleRetry}
                  style={{
                    background: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Submit Button */}
            <div className="button-group">
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span style={{ marginRight: '8px' }}>⏳</span>
                    Submitting Application...
                  </>
                ) : (
                  'Submit Application'
                )}
              </button>
            </div>

            {/* Helper Text */}
            <p style={{
              textAlign: 'center',
              color: '#666',
              fontSize: '0.85rem',
              marginTop: '20px',
              fontStyle: 'italic'
            }}>
              * Required fields must be completed before submission
            </p>
          </form>
        </Box>

      </div>
    </div>
  );
};

export default ScreeningPage;