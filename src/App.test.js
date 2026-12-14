// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AIBlockExplorer title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AIBlockExplorer/i);
    expect(titleElement).toBeInTheDocument();
});
