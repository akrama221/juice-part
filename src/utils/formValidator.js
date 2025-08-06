export const validationRules = {
  email: {
    required: true,
    pattern: /^[A-Z0-9._%+-]+@akramajuice\.com$/i,
    message: 'Please use your Akrama Juice company email',
    customValidator: (value) => {
      if (value && !value.includes('@akramajuice.com')) {
        return 'Email must be from Akrama Juice domain';
      }
      return '';
    }
  },
  password: {
    required: true,
    minLength: 8,
    maxLength: 30,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
    message: 'Password must include:',
    requirements: [
      'At least 8 characters',
      'One uppercase letter',
      'One lowercase letter',
      'One number',
      'One special character (@$!%*?&)'
    ]
  },
  phone: {
    required: true,
    pattern: /^\+256[0-9]{9}$/,
    message: 'Please enter a valid Ugandan phone number (+256 followed by 9 digits)',
    format: '+256XXXXXXXXX',
    customValidator: (value) => {
      if (value && !value.startsWith('+256')) {
        return 'Phone number must start with +256';
      }
      return '';
    }
  }
};

export const validateField = (name, value, rules) => {
  if (!rules[name]) return '';

  const rule = rules[name];
  const errors = [];
  
  // Required field validation
  if (rule.required && !value) {
    return `${name} is required`;
  }

  // Length validations
  if (rule.minLength && value.length < rule.minLength) {
    errors.push(`Must be at least ${rule.minLength} characters`);
  }
  
  if (rule.maxLength && value.length > rule.maxLength) {
    errors.push(`Must be less than ${rule.maxLength} characters`);
  }

  // Pattern validation
  if (rule.pattern && !rule.pattern.test(value)) {
    if (rule.requirements) {
      errors.push(...rule.requirements);
    } else {
      errors.push(rule.message);
    }
  }

  // Custom validator
  if (rule.customValidator) {
    const customError = rule.customValidator(value);
    if (customError) {
      errors.push(customError);
    }
  }

  return errors.length > 0 ? errors.join('. ') : '';
};

// Helper function to show real-time validation feedback
export const getFieldStatus = (name, value, touched, errors) => {
  if (!touched[name]) return '';
  if (errors[name]) return 'error';
  if (value) return 'success';
  return '';
};

// Format phone number as user types
export const formatPhone = (value) => {
  if (!value) return value;
  const numbers = value.replace(/[^\d]/g, '');
  if (numbers.length === 0) return '+256';
  return `+256${numbers.slice(0, 9)}`;
};