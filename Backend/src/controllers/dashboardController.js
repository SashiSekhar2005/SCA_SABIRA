const CHART_COLORS = ['#1d4ed8', '#6d28d9', '#059669', '#f97316', '#0f214d', '#0284c7']

function groupCounts(items, keyField, fallbackLabel = 'Other') {
  const counts = new Map()
  for (const item of items) {
    const label = (item[keyField] && String(item[keyField]).trim()) || fallbackLabel
    counts.set(label, (counts.get(label) || 0) + 1)
  }
  return Array.from(counts.entries()).map(([label, value], index) => ({
    label,
    value,
    color: CHART_COLORS[index % CHART_COLORS.length],
  }))
}

function getAdminDashboard({
  courseModel,
  studentModel,
  materialModel,
  videoModel,
  galleryModel,
  certificateModel,
}) {
  return async (_req, res, next) => {
    try {
      const [courses, students, materials, videos, gallery, certificates] = await Promise.all([
        courseModel.listCourses(),
        studentModel.listStudents(),
        materialModel.listMaterials(),
        videoModel.listVideos(),
        galleryModel.listPhotos(),
        certificateModel ? certificateModel.listCertificates() : Promise.resolve([]),
      ])

      const activeStudents = students.filter((s) => s.isActive).length
      const inactiveStudents = students.length - activeStudents

      const contentDistribution = [
        { label: 'Courses', value: courses.length, color: '#1d4ed8' },
        { label: 'Course PDFs', value: materials.length, color: '#6d28d9' },
        { label: 'Students', value: students.length, color: '#059669' },
        { label: 'Certificates', value: certificates.length, color: '#0284c7' },
        { label: 'Gallery', value: gallery.length, color: '#f97316' },
        { label: 'Videos', value: videos.length, color: '#0f214d' },
      ]

      return res.status(200).json({
        totals: {
          courses: courses.length,
          materials: materials.length,
          students: students.length,
          activeStudents,
          inactiveStudents,
          certificates: certificates.length,
          gallery: gallery.length,
          videos: videos.length,
        },
        charts: {
          contentDistribution,
          studentsByCourse: groupCounts(students, 'course', 'Unassigned'),
          materialsByCategory: groupCounts(materials, 'category', 'Notes'),
          videosBySection: groupCounts(videos, 'section', 'Studio'),
          galleryByCategory: groupCounts(gallery, 'category', 'Computer Lab'),
        },
        recent: {
          students: students.slice(0, 5),
          courses: courses.slice(0, 5),
          materials: materials.slice(0, 5),
        },
      })
    } catch (error) {
      return next(error)
    }
  }
}

function createDashboardController(deps) {
  return {
    getAdminDashboard: getAdminDashboard(deps),
  }
}

module.exports = {
  getAdminDashboard,
  createDashboardController,
}
