import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Header } from '../Header';

test('muestra el botón Exportar', () => {
  render(<Header onExport={() => {}} />);
  expect(screen.getByText('Exportar')).toBeInTheDocument();
});
