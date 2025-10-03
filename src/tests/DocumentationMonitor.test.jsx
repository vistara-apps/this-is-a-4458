/**
 * Tests for Documentation Monitor Component
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import DocumentationMonitor from '../components/DocumentationMonitor';
import crewaiService from '../services/crewaiService';

// Mock the CrewAI service
jest.mock('../services/crewaiService', () => ({
  getDocumentationStatus: jest.fn(),
  checkDocumentationUpdates: jest.fn()
}));

describe('DocumentationMonitor Component', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
    
    // Set up default mock returns
    crewaiService.getDocumentationStatus.mockReturnValue({
      xlayer: {
        name: 'X Layer',
        urls: [
          'https://docs.xlayer.tech/',
          'https://docs.xlayer.tech/docs/developer-docs/bridge-api'
        ],
        lastChecked: new Date('2024-01-01T12:00:00Z'),
        status: 'current'
      },
      okieFinance: {
        name: 'Okie Finance',
        urls: [
          'https://docs.okie.finance/',
          'https://docs.okie.finance/protocol/overview'
        ],
        lastChecked: new Date('2024-01-01T12:00:00Z'),
        status: 'updated'
      }
    });

    crewaiService.checkDocumentationUpdates.mockResolvedValue({
      xlayer: {
        hasUpdates: false,
        changes: [],
        apiStatus: 'operational',
        responseTime: 250,
        lastChecked: new Date(),
        source: 'X Layer',
        status: 'current'
      },
      okieFinance: {
        hasUpdates: true,
        changes: ['New API endpoint added', 'Updated fee structure'],
        apiStatus: 'operational',
        responseTime: 180,
        lastChecked: new Date(),
        source: 'Okie Finance',
        status: 'updated'
      }
    });
  });

  test('renders documentation monitor with header', () => {
    render(<DocumentationMonitor />);
    
    expect(screen.getByText('Documentation Monitor')).toBeInTheDocument();
    expect(screen.getByText(/Real-time monitoring of X Layer and Okie Finance/)).toBeInTheDocument();
    expect(screen.getByText('Check Now')).toBeInTheDocument();
  });

  test('displays documentation sources with correct status', () => {
    render(<DocumentationMonitor />);
    
    expect(screen.getByText('X Layer')).toBeInTheDocument();
    expect(screen.getByText('Okie Finance')).toBeInTheDocument();
    expect(screen.getByText('2 endpoints monitored')).toBeInTheDocument();
  });

  test('shows correct status indicators', () => {
    render(<DocumentationMonitor />);
    
    // Should show current status for X Layer and updated status for Okie Finance
    const statusElements = screen.getAllByText(/current|updated/i);
    expect(statusElements.length).toBeGreaterThan(0);
  });

  test('displays last checked time', () => {
    render(<DocumentationMonitor />);
    
    // Should display the last checked time
    expect(screen.getByText(/12:00:00/)).toBeInTheDocument();
  });

  test('handles check now button click', async () => {
    render(<DocumentationMonitor />);
    
    const checkButton = screen.getByText('Check Now');
    fireEvent.click(checkButton);
    
    // Button should show "Checking..." state
    expect(screen.getByText('Checking...')).toBeInTheDocument();
    
    // Wait for the check to complete
    await waitFor(() => {
      expect(crewaiService.checkDocumentationUpdates).toHaveBeenCalled();
    });
  });

  test('displays recent changes when available', async () => {
    render(<DocumentationMonitor />);
    
    // Trigger a documentation check
    const checkButton = screen.getByText('Check Now');
    fireEvent.click(checkButton);
    
    // Wait for results to be displayed
    await waitFor(() => {
      expect(screen.getByText('Recent Changes Detected')).toBeInTheDocument();
    });
    
    // Should show the mock changes
    expect(screen.getByText('New API endpoint added')).toBeInTheDocument();
    expect(screen.getByText('Updated fee structure')).toBeInTheDocument();
  });

  test('shows no changes message when no updates detected', async () => {
    // Mock no changes scenario
    crewaiService.checkDocumentationUpdates.mockResolvedValue({
      xlayer: {
        hasUpdates: false,
        changes: [],
        source: 'X Layer'
      },
      okieFinance: {
        hasUpdates: false,
        changes: [],
        source: 'Okie Finance'
      }
    });

    render(<DocumentationMonitor />);
    
    const checkButton = screen.getByText('Check Now');
    fireEvent.click(checkButton);
    
    await waitFor(() => {
      expect(screen.getByText('No recent changes detected')).toBeInTheDocument();
    });
  });

  test('displays API status and response time', async () => {
    render(<DocumentationMonitor />);
    
    const checkButton = screen.getByText('Check Now');
    fireEvent.click(checkButton);
    
    await waitFor(() => {
      expect(screen.getByText('operational')).toBeInTheDocument();
      expect(screen.getByText('250ms')).toBeInTheDocument();
      expect(screen.getByText('180ms')).toBeInTheDocument();
    });
  });

  test('shows documentation URLs with external links', () => {
    render(<DocumentationMonitor />);
    
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
    
    // Check that links have correct attributes
    links.forEach(link => {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  test('handles service errors gracefully', async () => {
    // Mock service error
    crewaiService.checkDocumentationUpdates.mockRejectedValue(new Error('Service unavailable'));
    
    render(<DocumentationMonitor />);
    
    const checkButton = screen.getByText('Check Now');
    fireEvent.click(checkButton);
    
    // Should not crash and should reset checking state
    await waitFor(() => {
      expect(screen.getByText('Check Now')).toBeInTheDocument();
    });
  });

  test('updates status periodically', () => {
    jest.useFakeTimers();
    
    render(<DocumentationMonitor />);
    
    // Fast-forward time to trigger periodic check
    jest.advanceTimersByTime(5 * 60 * 1000); // 5 minutes
    
    expect(crewaiService.checkDocumentationUpdates).toHaveBeenCalled();
    
    jest.useRealTimers();
  });

  test('displays correct status colors and backgrounds', () => {
    render(<DocumentationMonitor />);
    
    // Check that status indicators have appropriate styling
    const statusElements = document.querySelectorAll('[class*="text-primary"], [class*="text-warning"], [class*="text-danger"]');
    expect(statusElements.length).toBeGreaterThan(0);
  });

  test('shows truncated URLs when there are many', () => {
    // Mock data with more URLs
    crewaiService.getDocumentationStatus.mockReturnValue({
      xlayer: {
        name: 'X Layer',
        urls: [
          'https://docs.xlayer.tech/',
          'https://docs.xlayer.tech/api',
          'https://docs.xlayer.tech/guides',
          'https://docs.xlayer.tech/tutorials'
        ],
        status: 'current'
      }
    });

    render(<DocumentationMonitor />);
    
    expect(screen.getByText('+2 more URLs')).toBeInTheDocument();
  });
});