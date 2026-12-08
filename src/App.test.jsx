
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

// Keep the carousel out of these tests.
vi.mock('./components/FlexCarousel.jsx', () => ({
  default: () => null
}));

describe('MarketBridge application', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders the homepage', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /stock what people actually want/i
      })
    ).toBeInTheDocument();

    expect(screen.getByText('DEMO CUSTOMER REQUESTS')).toBeInTheDocument();
  });

  it('opens the demand insights dashboard', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Demand insights' })
    );

    expect(
      screen.getByRole('heading', { name: 'Demand insights' })
    ).toBeInTheDocument();

    expect(screen.getByText('Baby food')).toBeInTheDocument();
    expect(screen.getByText('Organic rice')).toBeInTheDocument();
  });

  it('shows an error when the product name is empty or spaces only', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Request a product' })
    );

    await user.type(screen.getByLabelText(/what product are you looking for/i), '   ');

    fireEvent.submit(
      screen.getByRole('form', { name: 'Customer product request' })
    );

    expect(
      screen.getByText(/please enter a product name/i)
    ).toBeInTheDocument();
  });

  it('saves a product request and displays it in demand insights', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Request a product' })
    );

    await user.type(
      screen.getByLabelText(/what product are you looking for/i),
      'Whole wheat pasta'
    );

    await user.click(
      screen.getByRole('button', { name: /submit product request/i })
    );

    expect(
      await screen.findByRole('status')
    ).toHaveTextContent(/request added/i);

    expect(JSON.parse(localStorage.getItem('mb_requests'))[0].product)
      .toBe('Whole wheat pasta');

    await user.click(
      screen.getByRole('button', { name: 'Demand insights' })
    );

    expect(screen.getByText('Whole wheat pasta')).toBeInTheDocument();
  });
});
