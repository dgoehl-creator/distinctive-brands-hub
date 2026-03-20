import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  // Only protect hq.distinctivebrands.com
  const hostname = request.headers.get('host') || '';
  
  if (hostname.startsWith('hq.')) {
    const auth = request.headers.get('authorization');
    
    if (!auth) {
      return new NextResponse('Unauthorized', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Mission Control"',
        },
      });
    }

    const [scheme, credentials] = auth.split(' ');
    
    if (scheme !== 'Basic') {
      return new NextResponse('Unauthorized', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Mission Control"',
        },
      });
    }

    const decoded = Buffer.from(credentials, 'base64').toString('utf-8');
    const [username, password] = decoded.split(':');

    if (username === 'dave' && password === 'db2026!') {
      return NextResponse.next();
    }

    return new NextResponse('Unauthorized', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Mission Control"',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
