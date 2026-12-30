import { getAllCourseLessons } from '@/constants/courses/index.ts';
import { COURSE_CARD_FILES, courseCardLessons } from '@/constants/flashcards/course-cards.ts';

type RouteContext = { params: Promise<{ file: string }> };

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return COURSE_CARD_FILES.map(({ file }) => ({ file }));
}

/** The data of the course cards, written once by the build (`course-cards.ts`). */
export async function GET(_request: Request, { params }: RouteContext) {
  const { file } = await params;
  const found = COURSE_CARD_FILES.find((entry) => entry.file === file);

  if (!found) {
    return new Response(null, { status: 404 });
  }

  return Response.json(courseCardLessons(getAllCourseLessons(found.locale), found.part), {
    headers: { 'X-Robots-Tag': 'noindex' }
  });
}
