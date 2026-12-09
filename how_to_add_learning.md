# How to Add Learning Archive Data

Edit `src/data/learningArchive.json` (source of truth for `/learning`). Empty fields are hidden automatically.

## Rules
- Public PDFs → `public/documents/...` (`/documents/file.pdf`)
- Images → Cloudinary HTTPS URLs
- Google Slides → published embed URL only (`https://docs.google.com/presentation/d/e/.../embed`)
- Hide drafts → `"published": false` or `"isPrivate": true`

## 1. Add Term Duration (`years[].terms[]`)
```json
{
  "id": "year-1-term-1",
  "termNumber": 1,
  "name": "Term 1",
  "duration": "Jan 2024 - Apr 2024 (14 weeks)",
  "courses": []
}
```

## 2. Add a Course (`years[].terms[].courses[]`)
```json
{
  "id": "y2-t2-course-slug",
  "name": "Course Name",
  "code": "CS204",
  "description": "Short description.",
  "skills": ["Skill 1"],
  "technologies": ["Python", "PostgreSQL"],
  "assignments": ["Assignment 1"],
  "projects": [{ "title": "Project", "codeUrl": "https://github.com/..." }],
  "memories": [{ "url": "https://res.cloudinary.com/...", "caption": "Caption" }],
  "resources": []
}
```

## 3. Add a Resource (`course.resources[]`)
`type`: `slides` | `report` | `assignment` | `lab` | `presentation` | `code` | `certificate` | `image` | `video` | `external`  
`displayMode`: `pdf` | `google-slides` | `image` | `youtube` | `video` | `code` | `external`

```json
{
  "title": "Database Report",
  "type": "report",
  "description": "Optional summary.",
  "url": "/documents/db-report.pdf",
  "previewUrl": "https://res.cloudinary.com/...",
  "displayMode": "pdf",
  "downloadable": true
}
```

## 4. Add an Internship (`internships[]`)
```json
{
  "id": "internship-y3",
  "title": "Software Engineering Internship",
  "year": 3,
  "term": 3,
  "period": "Jul 2026 - Sep 2026",
  "duration": "3 months",
  "organization": "Company Name",
  "role": "Intern Role",
  "responsibilities": ["Task 1"],
  "skillsDeveloped": ["Skill 1"],
  "technologies": ["Django", "PostgreSQL"],
  "report": { "title": "Report", "type": "report", "url": "/documents/report.pdf", "displayMode": "pdf", "downloadable": true },
  "finalPresentation": { "title": "Slides", "type": "presentation", "url": "https://docs.google.com/presentation/d/e/.../embed", "displayMode": "google-slides" },
  "certificate": { "title": "Certificate", "type": "certificate", "url": "https://res.cloudinary.com/...", "displayMode": "image" },
  "memories": [{ "url": "https://res.cloudinary.com/...", "caption": "Caption" }]
}
```

## 5. Add a Memory (`memories[]`)
Categories: `Classes`, `Teamwork`, `Presentations`, `Events`, `Campus life`, `Academic showcases`, `Internship memories`

```json
{
  "id": "mem-hci",
  "title": "HCI Showcase",
  "category": "Academic showcases",
  "year": 2,
  "term": 3,
  "slides": [{ "url": "https://res.cloudinary.com/...", "caption": "Prototype demo." }]
}
```

## Verify
```bash
npm run lint && npm run build
```
