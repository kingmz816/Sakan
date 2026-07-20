import { useState } from 'react';
import { FilterBar } from 'demo';
import { mockAreas } from '../../src/mockApi.js';

export const Default = () => {
  const [filters, setFilters] = useState({});
  return <FilterBar areas={mockAreas} filters={filters} onChange={setFilters} />;
};

export const FiltersApplied = () => {
  const [filters, setFilters] = useState({
    area: String(mockAreas[0].id),
    min_price: '150',
    bedrooms: '2',
  });
  return <FilterBar areas={mockAreas} filters={filters} onChange={setFilters} />;
};
