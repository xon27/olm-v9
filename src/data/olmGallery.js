import { asset } from '../utils/assets'

// Gallery categories stay visible even when no photos are published.
// To publish a new photo:
// 1) Put the image in the matching folder under /public/olmgallery/categories/.
// 2) Add its filename, caption and optional date/country to that category's photos array below.
// Existing legacy gallery images are retained separately in /public/olmgallery-archive/ and are NOT displayed.

const photo = (categoryFolder, file, caption, meta = {}) => ({
  src: asset(`olmgallery/categories/${categoryFolder}/${file}`),
  alt: caption,
  caption,
  ...meta,
})

export const galleryCategories = [
  {
    id: 'principal-visits',
    title: 'Employer & Principal Visits',
    description: 'Meetings, visits and recruitment activities with overseas employers, principals and partner representatives.',
    folder: 'employer-principal-visits',
    photos: [
      // photo('employer-principal-visits', 'example.jpg', 'Principal visit — Hong Kong', { date: 'September 2026', country: 'Hong Kong' }),
    ],
  },
  {
    id: 'interviews-screening',
    title: 'Applicant Interviews & Screening',
    description: 'Applicant screening, employer interviews and selection activities conducted by OLM.',
    folder: 'applicant-interviews-screening',
    photos: [],
  },
  {
    id: 'deployments-departures',
    title: 'Deployments & Departures',
    description: 'Approved worker deployment and departure activities, published with appropriate consent.',
    folder: 'deployments-departures',
    photos: [],
  },
  {
    id: 'orientations-training',
    title: 'Orientations & Training',
    description: 'Pre-departure briefings, orientations, preparation and training activities.',
    folder: 'orientations-training',
    photos: [],
  },
  {
    id: 'skills-assessment',
    title: 'Trade Tests & Skills Assessment',
    description: 'Job-related trade tests and skills assessments for skilled and industrial recruitment where applicable.',
    folder: 'trade-tests-skills-assessment',
    photos: [],
  },
  {
    id: 'recruitment-events',
    title: 'Job Fairs & Recruitment Events',
    description: 'Job fairs, recruitment drives, provincial activities and special hiring events.',
    folder: 'job-fairs-recruitment-events',
    photos: [],
  },
  {
    id: 'site-visits',
    title: 'International & Site Visits',
    description: 'Overseas employer facilities, workplaces and site visits where publication is appropriate.',
    folder: 'international-site-visits',
    photos: [],
  },
  {
    id: 'company-activities',
    title: 'OLM Company Activities',
    description: 'Selected company activities that reflect OLM culture, service and recruitment operations.',
    folder: 'olm-company-activities',
    photos: [],
  },
]

export const galleryPhotos = galleryCategories.flatMap((category) =>
  category.photos.map((item, index) => ({
    ...item,
    id: `${category.id}-${index + 1}`,
    categoryId: category.id,
    categoryTitle: category.title,
  }))
)

export const OLM_LOGO_SRC = asset('olm-logo.png')
