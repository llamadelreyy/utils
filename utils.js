import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function to combine CSS classes with Tailwind CSS class merging
 * @param {...any} inputs - Class names to combine
 * @returns {string} Combined and merged class names
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

/**
 * Format timestamp to a readable date string
 * @param {string|Date} timestamp - The timestamp to format
 * @returns {string} Formatted date string
 */
export function formatTimestamp(timestamp) {
  if (!timestamp) return 'N/A'
  
  try {
    const date = new Date(timestamp)
    if (isNaN(date.getTime())) return 'Invalid Date'
    
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch (error) {
    return 'Invalid Date'
  }
}

/**
 * Get badge color based on status
 * @param {string} status - The status to get color for
 * @returns {string} Badge variant class
 */
export function getStatusBadgeColor(status) {
  if (!status) return 'secondary'
  
  const statusLower = status.toLowerCase()
  
  switch (statusLower) {
    case 'success':
    case 'completed':
    case 'active':
    case 'online':
      return 'success'
    case 'warning':
    case 'pending':
    case 'processing':
      return 'warning'
    case 'error':
    case 'failed':
    case 'offline':
    case 'inactive':
      return 'error'
    case 'info':
    case 'draft':
      return 'default'
    default:
      return 'secondary'
  }
}