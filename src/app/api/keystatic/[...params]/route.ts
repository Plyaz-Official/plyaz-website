import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '../../../../../keystatic.config';

const editor = makeRouteHandler({ config });

async function handleEditorRequest(request: Request) {
  if (process.env.NODE_ENV !== 'development') {
    return new Response(null, { status: 404 });
  }

  return request.method === 'GET' ? editor.GET(request) : editor.POST(request);
}

export { handleEditorRequest as GET, handleEditorRequest as POST };
