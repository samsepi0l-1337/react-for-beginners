import { act } from 'react';
import { createRoot } from 'react-dom/client';

import Detail from './Details';

jest.mock('react-router-dom', () => ({ useParams: () => ({ id: '42' }) }), {
  virtual: true,
});

test('the detail route displays the movie ID without fetching unused data', async () => {
  const container = document.createElement('div');
  const root = createRoot(container);
  const saved = global.fetch;
  const savedActEnvironment = global.IS_REACT_ACT_ENVIRONMENT;
  global.fetch = jest.fn().mockResolvedValue({ json: async () => ({ data: {} }) });
  global.IS_REACT_ACT_ENVIRONMENT = true;
  try {
    await act(async () => {
      root.render(<Detail />);
    });
    expect(container.querySelector('h1').textContent).toBe('Detail 42');
    expect(global.fetch).not.toHaveBeenCalled();
  } finally {
    await act(async () => root.unmount());
    global.fetch = saved;
    global.IS_REACT_ACT_ENVIRONMENT = savedActEnvironment;
  }
});
