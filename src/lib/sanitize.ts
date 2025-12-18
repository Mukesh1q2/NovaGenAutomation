// sanitize.ts - Input sanitization utilities

import DOMPurify from 'dompurify'

// Sanitize HTML content to prevent XSS attacks
export const sanitizeHtml = (dirty: string): string => {
  // On the server side, we need to provide a window-like object
  if (typeof window === 'undefined') {
    // In server environment, return the input as-is or use a server-side sanitizer
    // For now, we'll return a stripped version
    return dirty.replace(/<[^>]*>?/gm, '')
  }
  
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br', 'ul', 'ol', 'li', 'a'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
    FORBID_SCRIPTS: true,
    FORBID_ATTR: ['onload', 'onerror', 'onclick', 'onmouseover', 'onmouseout']
  })
}

// Sanitize plain text by removing potentially dangerous characters
export const sanitizeText = (text: string): string => {
  if (!text) return ''
  
  // Remove or escape potentially dangerous characters
  return text
    .replace(/[<>]/g, '') // Remove < and > characters
    .trim()
}

// Sanitize email addresses
export const sanitizeEmail = (email: string): string => {
  if (!email) return ''
  
  // Basic email sanitization - remove whitespace and ensure valid format
  const cleanEmail = email.trim().toLowerCase()
  
  // Basic validation - this is not a replacement for proper validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return ''
  }
  
  return cleanEmail
}

// Sanitize URLs
export const sanitizeUrl = (url: string): string => {
  if (!url) return ''
  
  try {
    // Trim whitespace
    const cleanUrl = url.trim()
    
    // If it doesn't start with http, add https://
    if (!/^https?:\/\//i.test(cleanUrl)) {
      return `https://${cleanUrl}`
    }
    
    // Validate URL format
    new URL(cleanUrl)
    return cleanUrl
  } catch (error) {
    // Invalid URL
    return ''
  }
}

// Sanitize phone numbers
export const sanitizePhone = (phone: string): string => {
  if (!phone) return ''
  
  // Remove all non-digit characters except +
  const cleanPhone = phone.replace(/[^0-9+]/g, '')
  
  // Basic validation for Indian phone numbers
  if (cleanPhone.length >= 10 && cleanPhone.length <= 15) {
    return cleanPhone
  }
  
  return ''
}

// Sanitize product names and descriptions
export const sanitizeProductName = (name: string): string => {
  if (!name) return ''
  
  // Remove potentially dangerous characters while preserving legitimate punctuation
  return name
    .replace(/[<>]/g, '') // Remove < and > characters
    .replace(/["']/g, '') // Remove quotes
    .trim()
}

// Sanitize product descriptions
export const sanitizeProductDescription = (description: string): string => {
  if (!description) return ''
  
  // Allow some basic HTML tags for formatting
  return sanitizeHtml(description)
}

// Generic sanitization function for form inputs
export const sanitizeInput = (input: any, type: string = 'text'): any => {
  if (input === null || input === undefined) return ''
  
  switch (type) {
    case 'email':
      return sanitizeEmail(String(input))
    case 'url':
      return sanitizeUrl(String(input))
    case 'phone':
      return sanitizePhone(String(input))
    case 'html':
      return sanitizeHtml(String(input))
    case 'product-name':
      return sanitizeProductName(String(input))
    case 'product-description':
      return sanitizeProductDescription(String(input))
    case 'text':
    default:
      return sanitizeText(String(input))
  }
}