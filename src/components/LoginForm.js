import React, { useState } from 'react';
import { validationRules, validateField } from '../utils/formValidator';

function LoginForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    phone: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // Validate on change if field was touched
    if (touched[name]) {
      const error = validateField(name, newValue, validationRules);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    
    // Mark field as touched
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    // Validate on blur
    const error = validateField(name, value, validationRules);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(field => {
      if (field !== 'rememberMe') {
        const error = validateField(field, formData[field], validationRules);
        if (error) newErrors[field] = error;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Akrama Juice Uganda</h2>
        <p className="text-sm text-gray-600">Staff Portal - Kampala Branch</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Company Email
          <input
            type="email"
            name="email"
            placeholder="yourname@akramajuice.com"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`mt-1 block w-full rounded-md shadow-sm ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
          />
        </label>
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Password
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`mt-1 block w-full rounded-md shadow-sm ${
              errors.password ? 'border-red-500' : 'border-gray-300'
            }`}
          />
        </label>
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">{errors.password}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Phone Number
          <input
            type="tel"
            name="phone"
            placeholder="+256 7XX XXX XXX"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`mt-1 block w-full rounded-md shadow-sm ${
              errors.phone ? 'border-red-500' : 'border-gray-300'
            }`}
          />
        </label>
        {errors.phone && (
          <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
            className="h-4 w-4 text-orange-600"
          />
          <label className="ml-2 block text-sm text-gray-900">
            Remember me
          </label>
        </div>
        <div className="text-sm">
          <a href="#" className="text-orange-600 hover:text-orange-500">
            Forgot password?
          </a>
        </div>
      </div>

      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
      >
        Sign in to Portal
      </button>

      <div className="text-center text-sm text-gray-600">
        Need help? Contact IT Support at
        <a href="tel:+256200123456" className="text-orange-600 hover:text-orange-500 ml-1">
          +256 200 123 456
        </a>
      </div>
    </form>
  );
}

export default LoginForm;