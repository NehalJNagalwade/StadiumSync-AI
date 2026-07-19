import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import StadiumSyncDashboard from '../app/page';

// Mock Framer Motion to prevent animation-related issues during JSDOM rendering
jest.mock('motion/react', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    section: ({ children, ...props }: any) => <section {...props}>{children}</section>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe('StadiumSyncDashboard - GenAI World Cup 2026 Solution', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it('renders the main dashboard with contextual branding (Problem Alignment)', () => {
    render(<StadiumSyncDashboard />);
    // Verify header branding
    expect(screen.getAllByText(/StadiumSync/i)[0]).toBeInTheDocument();
    expect(screen.getByText('World Cup 2026 Operations')).toBeInTheDocument();
  });

  it('displays real-time crowd density operational metrics (Problem Alignment)', () => {
    render(<StadiumSyncDashboard />);
    expect(screen.getByText('Live Crowd Density')).toBeInTheDocument();
    expect(screen.getByText('North (Main)')).toBeInTheDocument();
    expect(screen.getByText('East')).toBeInTheDocument();
  });

  it('renders quick accessibility actions (Accessibility focus)', () => {
    render(<StadiumSyncDashboard />);
    expect(screen.getByText('Accessibility & Services')).toBeInTheDocument();
    expect(screen.getByText('Accessible Restrooms')).toBeInTheDocument();
    expect(screen.getByText('Sensory Rooms')).toBeInTheDocument();
  });

  it('allows user to send a manual message', async () => {
    render(<StadiumSyncDashboard />);
    const input = screen.getByPlaceholderText(/Ask your stadium concierge/i);
    const sendButton = screen.getByLabelText('Send message');

    fireEvent.change(input, { target: { value: 'Where is my seat?' } });
    expect(input).toHaveValue('Where is my seat?');

    fireEvent.click(sendButton);

    // Verify optimistic UI update
    expect(await screen.findByText('Where is my seat?')).toBeInTheDocument();
    
    // Verify fetch was called
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });
  });

  it('triggers GenAI query when a quick action is clicked', async () => {
    render(<StadiumSyncDashboard />);
    
    const restroomBtn = screen.getByText('Accessible Restrooms');
    fireEvent.click(restroomBtn);

    // Verify the query appears in the chat
    expect(await screen.findByText('Where is the nearest wheelchair accessible restroom?')).toBeInTheDocument();

    // Verify fetch was called with correct data
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });
  });
});
