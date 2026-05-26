import { RenderMode } from '@angular/ssr';

import { serverRoutes } from './app.routes.server';

describe('serverRoutes', () => {
  it('prerenders only the static home route and leaves other routes to live SSR', () => {
    expect(serverRoutes).toEqual([
      {
        path: '',
        renderMode: RenderMode.Prerender,
      },
      {
        path: '**',
        renderMode: RenderMode.Server,
      },
    ]);
  });
});
