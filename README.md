# AcademiX / Eden University eCampus - Local Replica

## Source
Replicated from the live Eden University AcademiX portal: `https://ecampus.edenuniversity.edu.zm/` (per `guide.txt`).

## Replicated pages (from live site)
Public (captured from live HTML/assets):
- `index.html` — Login page (front page). Same layout/branding/colors/fonts/logo/campus background/form.
- `forgot-password.html` — Password Recovery (`/ForgotPassword/Index`).
- `register.html` — Candidate Registration / Apply Now (`/Admin/CandidateRegistration`).

Authenticated internal pages (captured via Edge remote debugging from the logged-in student tab, including visible data):
- `dashboard.html` — Student Dashboard (`/Home/Student_Dashboard`)
- `register-courses.html` — Register Courses (`/CourseRegistration/RegisterCourses`)
- `registration-history.html` — Registration History (`/CourseRegistration/RegistrationHistory`)
- `my-courses.html` — My Courses (`/Course/MyCourses`)
- `results.html` — Academic Results (`/StudentResults/Results`)
- `exam-docket.html` — Exam Docket (`/StudentExamDocket/Index`)
- `result-appeals.html` — Result Appeals (`/ResultAppeal/MyAppeals`)
- `academic-request.html` — Academic Request (`/AcademicRequest/Submit`)
- `timetable.html` — My Timetable (`/Timetable/StudentTimetable`)
- `online-meetings.html` — Online Meetings (`/ZoomMeetings/Index`)
- `academic-calendar.html` — Academic Calendar (`/PublicAcademicCalendar/Index`)
- `finance.html` — Finance (`/Payments/StudentFinance`)
- `study-permit.html` — Study Permit (`/StudyPermit/Index`)
- `accommodation.html` — Apply For A Room (`/StudentAccommodationApplication/Index`)
- `profile.html` — Profile (`/Profile/Index`)

Assets downloaded from live site:
- `images/institution-logo.png`, `images/campus.jpg`, `favicon.ico`
- `css/tailwind.css`
- `js/attr-json.js`, `js/student_dashboard.js`
- `uploads/STUDENT HANDBOOK 2026.pdf`, `uploads/student-photos/2024062995.png`
- `pages/*.json` — captured page source snapshots (main/nav/aside HTML) used to build the pages

## Local functionality / RBAC
- `js/auth.js` — local RBAC auth (localStorage), roles: `admin`, `student`. Designed to be replaced by Supabase Auth.
- `admin.html` — admin-only (RBAC) page to set admin credentials and view local users.
- Login is wired locally: admin -> `admin.html`, student -> `dashboard.html`. Internal pages have a local session guard.

Default local accounts (change before use):
- Admin: `admin@edenuniversity.edu.zm` / `ADMIN001` / `Admin@123` (role: admin) — **change this**
- Demo student: `student@edenuniversity.edu.zm` / `EDU2024001` / `Student@123` (role: student)

## Architecture (target, per guide)
- Frontend: HTML/CSS/JS -> Vercel
- Source code: GitHub
- Database/Auth: Supabase (replace localStorage)

## Notes
- Internal page markup/content was captured from the live authenticated student session (Edge remote debugging). Data shown is the real data displayed for that account at capture time.
- Some original server-side actions (form submissions, PDF generation endpoints, etc.) remain as captured in the markup; wire to Supabase/local handlers in the next step.
- No invented pages/styles were added; replicated pages come from the live site.
