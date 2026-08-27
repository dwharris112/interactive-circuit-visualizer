// @vitest-environment jsdom

import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';
test('renders the app heading', () => { render(<App />); expect(screen.getByRole('heading')).toBeInTheDocument(); });


