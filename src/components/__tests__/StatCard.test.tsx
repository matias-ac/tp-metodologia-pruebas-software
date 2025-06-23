import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { StatCard } from '../StatCard';

test('muestra el valor numérico con formato', () => {
  render(<StatCard title="Ingresos" value={1500} icon={<div />} />);
  expect(screen.getByText('$1,500')).toBeInTheDocument();
});