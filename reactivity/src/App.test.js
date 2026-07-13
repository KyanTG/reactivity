import { render, screen } from '@testing-library/react';
import Heading from './App';

test('renders learn react link', () => {
  render(<Heading />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
