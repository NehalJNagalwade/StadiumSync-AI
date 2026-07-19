import '@testing-library/jest-dom';

// Mock the global fetch API for all tests
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ text: 'Mock response from AI Concierge' }),
  })
) as jest.Mock;

// Mock window.HTMLElement.prototype.scrollIntoView to prevent errors during rendering tests
window.HTMLElement.prototype.scrollIntoView = function() {};
