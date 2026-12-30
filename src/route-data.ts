// Each manual's What's new page is first in its sidebar, but it isn't part of the
// reading order, so the Previous and Next links leave it out.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  if (route.id.endsWith('/whats-new')) {
    route.pagination = { prev: undefined, next: undefined };
  } else if (route.pagination.prev?.href.endsWith('/whats-new/')) {
    route.pagination.prev = undefined;
  }
});
