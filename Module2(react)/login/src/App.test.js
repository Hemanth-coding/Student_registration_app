import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('signing up saves the student and opens the dashboard', () => {
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText('Username'), {
    target: { value: 'Asha' },
  });
  fireEvent.change(screen.getByPlaceholderText('Email'), {
    target: { value: 'asha@example.com' },
  });
  fireEvent.change(screen.getByPlaceholderText('Password'), {
    target: { value: 'demo-password' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Sign Up' }));

  expect(screen.getByText('Welcome, Asha!')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('students'))).toEqual([
    { name: 'Asha', email: 'asha@example.com' },
  ]);
});

test('logging in with a saved email opens the dashboard', () => {
  localStorage.setItem(
    'students',
    JSON.stringify([{ name: 'Asha', email: 'asha@example.com' }]),
  );
  jest.spyOn(window, 'alert').mockImplementation(() => {});
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Login' }));
  fireEvent.change(screen.getByPlaceholderText('Email'), {
    target: { value: 'asha@example.com' },
  });
  fireEvent.change(screen.getByPlaceholderText('Password'), {
    target: { value: 'any-demo-password' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Login' }));

  expect(screen.getByText('Welcome, Asha!')).toBeInTheDocument();
});
