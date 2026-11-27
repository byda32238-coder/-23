import React, { useMemo } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Layers,
  PenTool,
  Users,
} from 'lucide-react';
import { INITIAL_MUSHAF_SURAHS, toArabicDigits, TOTAL_MUSHAF_PAGES } from '../../utils/mushafData';
import { prefetchProgram } from '../../utils/programPrefetch';

export type AcademyProgramView = 'mushaf' | 'tajweed' | 'reading' | 'whiteboard' | 'reports' | 'students';

interface HomeGatewayProps {
  onNavigate: (view: AcademyProgramView) => void;
}

const MUSHAF_LAST_PAGE_KEY = 'talakah_mushaf_last_page_v1';

function getSavedMushafPosition(): { pageNum: number; surahName: string } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(MUSHAF_LAST_PAGE_KEY);
    if (!raw) return null;
    const pageNum = Number.parseInt(raw, 10);
    if (!Number.isFinite(pageNum) || pageNum < 1 || pageNum > TOTAL_MUSHAF_PAGES) {
      return null;
    }
    let surahName = INITIAL_MUSHAF_SURAHS[0]?.name || 'الفاتحة';
    for (const s of INITIAL_MUSHAF_SURAHS) {
      if (s.startPage <= pageNum) {
        surahName = s.name;
      } else {
        break;
      }
    }
    return { pageNum, surahName };
  } catch {
    return null;
  }
}

export const HomeGateway: React.FC<HomeGatewayProps> = ({ onNavigate }) => {
  const savedMushafPos = useMemo(() => getSavedMushafPosition(), []);

  return (
    <main id="platform-home">
      <section className="home-hero">
        <h1 className="home-hero-title">اختر البرنامج للبدء</h1>
      </section>

      <section className="home-programs-grid" aria-label="البرامج المتاحة">
        <button
          type="button"
          id="gateway-mushaf-card"
          className="home-program-card is-mushaf"
          onMouseEnter={() => prefetchProgram('mushaf')}
          onFocus={() => prefetchProgram('mushaf')}
          onClick={() => onNavigate('mushaf')}
        >
          <div className="home-card-top">
            <span className="home-card-icon" aria-hidden="true">
              <BookOpen className="w-6 h-6" strokeWidth={2.1} />
            </span>
            <h2 className="home-card-title">المصحف الشريف</h2>
            <span className="home-card-arrow" aria-hidden="true">
              <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
            </span>
          </div>

          <p className="home-card-desc">
            مصحف المدينة (٦٠٤ صفحة) بالتلاوة والتفسير وألوان التجويد وأدوات المعلم.
          </p>

          {savedMushafPos && (
            <div className="home-resume-chip">
              <Bookmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {savedMushafPos.pageNum > 1
                  ? `أكمل من سورة ${savedMushafPos.surahName} · ص ${toArabicDigits(savedMushafPos.pageNum)}`
                  : `آخر موضع: سورة ${savedMushafPos.surahName} · ص ${toArabicDigits(savedMushafPos.pageNum)}`}
              </span>
            </div>
          )}
        </button>

        <button
          type="button"
          id="gateway-tajweed-card"
          className="home-program-card is-tajweed"
          onMouseEnter={() => prefetchProgram('tajweed')}
          onFocus={() => prefetchProgram('tajweed')}
          onClick={() => onNavigate('tajweed')}
        >
          <div className="home-card-top">
            <span className="home-card-icon" aria-hidden="true">
              <GraduationCap className="w-6 h-6" strokeWidth={2.1} />
            </span>
            <h2 className="home-card-title">برنامج التجويد</h2>
            <span className="home-card-arrow" aria-hidden="true">
              <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
            </span>
          </div>

          <p className="home-card-desc">
            شرح مرئي لأحكام التجويد ومخارج الحروف مع تمارين وتطبيق على المصحف.
          </p>
        </button>

        <button
          type="button"
          id="gateway-reading-card"
          className="home-program-card is-reading"
          onMouseEnter={() => prefetchProgram('reading')}
          onFocus={() => prefetchProgram('reading')}
          onClick={() => onNavigate('reading')}
        >
          <div className="home-card-top">
            <span className="home-card-icon" aria-hidden="true">
              <Layers className="w-6 h-6" strokeWidth={2.1} />
            </span>
            <h2 className="home-card-title">التدريب القرائي</h2>
            <span className="home-card-arrow" aria-hidden="true">
              <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
            </span>
          </div>

          <p className="home-card-desc">
            منهج متدرج لتأسيس القراءة العربية بالحركات والمدود والسكون والتنوين.
          </p>
        </button>

        <button
          type="button"
          id="gateway-whiteboard-card"
          className="home-program-card is-whiteboard"
          onMouseEnter={() => prefetchProgram('whiteboard')}
          onFocus={() => prefetchProgram('whiteboard')}
          onClick={() => onNavigate('whiteboard')}
        >
          <div className="home-card-top">
            <span className="home-card-icon" aria-hidden="true">
              <PenTool className="w-6 h-6" strokeWidth={2.1} />
            </span>
            <h2 className="home-card-title">السبورة التفاعلية</h2>
            <span className="home-card-arrow" aria-hidden="true">
              <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
            </span>
          </div>

          <p className="home-card-desc">
            سبورة شرح متعددة الصفحات بالكتابة وإدراج الآيات وتصدير PDF.
          </p>
        </button>

        <button
          type="button"
          id="gateway-reports-card"
          className="home-program-card is-reports"
          onMouseEnter={() => prefetchProgram('reports')}
          onFocus={() => prefetchProgram('reports')}
          onClick={() => onNavigate('reports')}
        >
          <div className="home-card-top">
            <span className="home-card-icon" aria-hidden="true">
              <ClipboardCheck className="w-6 h-6" strokeWidth={2.1} />
            </span>
            <h2 className="home-card-title">تقارير الحصص</h2>
            <span className="home-card-arrow" aria-hidden="true">
              <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
            </span>
          </div>

          <p className="home-card-desc">
            توثيق الحصة بالتقاط الآيات والعلامات من المصحف وتصدير التقرير PDF.
          </p>
        </button>

        <button
          type="button"
          id="gateway-students-card"
          className="home-program-card is-students"
          onMouseEnter={() => prefetchProgram('students')}
          onFocus={() => prefetchProgram('students')}
          onClick={() => onNavigate('students')}
        >
          <div className="home-card-top">
            <span className="home-card-icon" aria-hidden="true">
              <Users className="w-6 h-6" strokeWidth={2.1} />
            </span>
            <h2 className="home-card-title">ملف الطالب</h2>
            <span className="home-card-arrow" aria-hidden="true">
              <ArrowLeft className="w-4 h-4" strokeWidth={2.3} />
            </span>
          </div>

          <p className="home-card-desc">
            متابعة موحدة لمواضع التوقف في المصحف والدروس وسجل تقارير كل طالب.
          </p>
        </button>
      </section>
    </main>
  );
};

export default HomeGateway;
