import { NextResponse } from 'next/server';
import { getSession } from '../../../lib/session';

export const dynamic = 'force-dynamic';

// Who is signed in, for the header and the enrol buttons. Public pages are the same for
// everyone and served from the cache, so the browser asks for this only when it has a session.
export async function GET() {
  const { user, profile, supabase } = await getSession();
  const headers = { 'Cache-Control': 'private, no-store' };
  if (!user) return NextResponse.json({ user: null }, { headers });
  const [courses, internships] = await Promise.all([
    supabase.from('course_enrollments').select('id, status, course_id').eq('student_id', user.id),
    supabase.from('internship_enrollments').select('id, status, internship_id').eq('student_id', user.id),
  ]);
  const by = (rows, key) => Object.fromEntries((rows || []).map((e) => [e[key], { id: e.id, status: e.status }]));
  return NextResponse.json({
    user: { email: user.email },
    profile: { full_name: profile?.full_name || '', role: profile?.role || 'student' },
    enrolled: { course: by(courses.data, 'course_id'), internship: by(internships.data, 'internship_id') },
  }, { headers });
}
