// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders FakeFalafel title', () => {
    render(<App />);
    const titleElement = screen.getByText(/FakeFalafel/i);
    expect(titleElement).toBeInTheDocument();
});
