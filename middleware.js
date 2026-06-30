import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';

const RUTAS_AUTH = ['/registro', '/perfil', '/editar'];
const RUTAS_ADMIN = ['/administracion'];

export async function middleware(request) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  const { pathname } = request.nextUrl;

  const esRutaAuth = RUTAS_AUTH.some((ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`));
  const esRutaAdmin = RUTAS_ADMIN.some((ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`));

  if ((esRutaAuth || esRutaAdmin) && !user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (esRutaAdmin && user) {
    const { data: perfil } = await supabase
      .from('perfiles')
      .select('rol')
      .eq('id', user.id)
      .maybeSingle();

    if (perfil?.rol !== 'admin') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ['/registro', '/perfil', '/administracion', '/editar/:path*'],
};
