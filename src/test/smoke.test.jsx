import React from 'react';
import { render, screen, within } from '@testing-library/react';
import App from '../App';

describe('App smoke test', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders main dashboard navigation without crashing', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /Clinic Dashboard/i })).toBeInTheDocument();

    const nav = within(screen.getByRole('navigation'));
    expect(nav.getByRole('button', { name: /Dashboard/i })).toBeInTheDocument();
    expect(nav.getByRole('button', { name: /Patients/i })).toBeInTheDocument();
    expect(nav.getByRole('button', { name: /Appointments/i })).toBeInTheDocument();
    expect(nav.getByRole('button', { name: /Prescriptions/i })).toBeInTheDocument();
    expect(nav.getByRole('button', { name: /AI Assistant/i })).toBeInTheDocument();
    expect(nav.getByRole('button', { name: /Reports & Analytics/i })).toBeInTheDocument();
    expect(nav.getByRole('button', { name: /Settings/i })).toBeInTheDocument();
  });
});
