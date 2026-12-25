import { useEffect, useState } from 'react'
import logoImg from '../assets/Logo.png'
import { COURSES } from '../data/siteData'
import { useRouter } from '../routerContext'
import { api } from '../services/api'
import AdminCertificatesTab from './admin/AdminCertificatesTab'
import AdminGalleryTab from './admin/AdminGalleryTab'
import AdminLoginView from './admin/AdminLoginView'
import AdminMaterialsTab from './admin/AdminMaterialsTab'
import AdminNotificationsTab from './admin/AdminNotificationsTab'
import AdminOverviewTab from './admin/AdminOverviewTab'
import AdminRegistrationsTab from './admin/AdminRegistrationsTab'
import AdminSettingsTab from './admin/AdminSettingsTab'
import AdminSidebarIcon from './admin/AdminSidebarIcon'
import AdminStudentsTab from './admin/AdminStudentsTab'
import AdminVideosTab from './admin/AdminVideosTab'

const ADMIN_TOKEN_KEY = 'sca_admin_token'

function AdminDashboardPage({ onAuthChange }) {
  const { navigate } = useRouter()
  const [token, setToken] = useState(() => localStorage.getItem(ADMIN_TOKEN_KEY) || '')
  const [admin, setAdmin] = useState(null)
  const [authChecking, setAuthChecking] = useState(() => Boolean(localStorage.getItem(ADMIN_TOKEN_KEY)))
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [formOpen, setFormOpen] = useState(false)

  // Login form
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [statusMsg, setStatusMsg] = useState('')
  const [error, setError] = useState('')
  const [busyModal, setBusyModal] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Data lists
  const [courses, setCourses] = useState(COURSES)
  const [students, setStudents] = useState([])
  const [materials, setMaterials] = useState([])
  const [videos, setVideos] = useState([])
  const [videoListTab, setVideoListTab] = useState('youtube')
  const [galleryPhotos, setGalleryPhotos] = useState([])
  const [certificates, setCertificates] = useState([])
  const [notifications, setNotifications] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [siteSettings, setSiteSettings] = useState(null)
  const [dashboardData, setDashboardData] = useState(null)
  const [breakdownChart, setBreakdownChart] = useState('studentsByCourse')

  // Course CRUD form
  const [editingCourseId, setEditingCourseId] = useState(null)
  const [crsTitle, setCrsTitle] = useState('')
  const [crsCategory, setCrsCategory] = useState('Office & Basics')
  const [crsDuration, setCrsDuration] = useState('3 months')
  const [crsLevel, setCrsLevel] = useState('Beginner')
  const [crsMode, setCrsMode] = useState('Classroom / Online')
  const [crsPrice, setCrsPrice] = useState('₹4,500')
  const [crsDesc, setCrsDesc] = useState('')
  const [crsHighlights, setCrsHighlights] = useState('')
  const [crsFeatured, setCrsFeatured] = useState(true)
  const [crsImage, setCrsImage] = useState(null)

  // Student CRUD form
  const [editingStudentId, setEditingStudentId] = useState(null)
  const [stuName, setStuName] = useState('')
  const [stuCourse, setStuCourse] = useState(COURSES[0].title)
  const [stuPhone, setStuPhone] = useState('')
  const [stuParentName, setStuParentName] = useState('')
  const [stuParentPhone, setStuParentPhone] = useState('')
  const [stuEmail, setStuEmail] = useState('')
  const [stuBatch, setStuBatch] = useState('Morning 9 AM')
  const [stuPass, setStuPass] = useState('')

  // Material CRUD form
  const [editingMaterialId, setEditingMaterialId] = useState(null)
  const [matTitle, setMatTitle] = useState('')
  const [matCourseId, setMatCourseId] = useState('')
  const [matCourseFallback, setMatCourseFallback] = useState(COURSES[0].title)
  const [matCategory, setMatCategory] = useState('Notes')
  const [matDesc, setMatDesc] = useState('')
  const [matFile, setMatFile] = useState(null)

  // Video CRUD form
  const [editingVideoId, setEditingVideoId] = useState(null)
  const [vidSourceType, setVidSourceType] = useState('youtube')
  const [vidTitle, setVidTitle] = useState('')
  const [vidSection, setVidSection] = useState('Studio')
  const [vidCategory, setVidCategory] = useState('YouTube Channel')
  const [vidCourse, setVidCourse] = useState('')
  const [vidYoutubeUrl, setVidYoutubeUrl] = useState('')
  const [vidFile, setVidFile] = useState(null)
  const [vidThumbFile, setVidThumbFile] = useState(null)
  const [videoUploading, setVideoUploading] = useState(false)

  // Gallery CRUD form
  const [editingGalleryId, setEditingGalleryId] = useState(null)
  const [galTitle, setGalTitle] = useState('')
  const [galCategory, setGalCategory] = useState('Computer Lab')
  const [galCaption, setGalCaption] = useState('')
  const [galFile, setGalFile] = useState(null)

  // Certificate CRUD form
  const [editingCertId, setEditingCertId] = useState(null)
  const [certNo, setCertNo] = useState('')
  const [certStudentId, setCertStudentId] = useState('')
  const [certStudentName, setCertStudentName] = useState('')
  const [certCourse, setCertCourse] = useState(COURSES[0].title)
  const [certGrade, setCertGrade] = useState('A+')
  const [certIssueDate, setCertIssueDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [certRemarks, setCertRemarks] = useState('')
  const [certFile, setCertFile] = useState(null)

  // Notification CRUD form
  const [editingNotifId, setEditingNotifId] = useState(null)
  const [notifTitle, setNotifTitle] = useState('')
  const [notifSection, setNotifSection] = useState('Batch')
  const [notifCourseOrBatch, setNotifCourseOrBatch] = useState('')
  const [notifDetails, setNotifDetails] = useState('')
  const [notifIsActive, setNotifIsActive] = useState(true)
  const [notifStartAt, setNotifStartAt] = useState('')
  const [notifEndAt, setNotifEndAt] = useState('')
  const [notifDuration, setNotifDuration] = useState('0')
  const [notifDelay, setNotifDelay] = useState('1')
  const [notifCtaText, setNotifCtaText] = useState('Explore Courses')
  const [notifCtaLink, setNotifCtaLink] = useState('/academy')
  const [notifExistingImageUrl, setNotifExistingImageUrl] = useState('')
  const [notifRemoveImage, setNotifRemoveImage] = useState(false)
  const [notifFile, setNotifFile] = useState(null)

  // Replace credentials form
  const [currPass, setCurrPass] = useState('')
  const [newName, setNewName] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newPass, setNewPass] = useState('')
  const [healthInfo, setHealthInfo] = useState(null)

  useEffect(() => {
    if (onAuthChange) onAuthChange(Boolean(admin))
    return () => {
      if (onAuthChange) onAuthChange(false)
    }
  }, [admin, onAuthChange])

  useEffect(() => {
    if (!token) return
    let active = true

    async function fetchAdminData() {
      try {
        const meRes = await api.getAdminMe(token)
        if (!active) return
        setAdmin(meRes.user)
        setAuthChecking(false)
      } catch (err) {
        if (!active) return
        setAuthChecking(false)
        if (err?.status === 401 || err?.status === 403) {
          localStorage.removeItem(ADMIN_TOKEN_KEY)
          setToken('')
          setAdmin(null)
        }
        return
      }

      const [dashRes, stuRes, matRes, vidRes, galRes, certRes, notifRes, regRes, setRes, hlthRes] =
        await Promise.allSettled([
          api.getAdminDashboard(token),
          api.listStudents(token),
          api.listMaterials(token),
          api.listVideos(),
          api.listGallery(),
          api.listCertificates(token),
          api.listNotifications(token),
          api.listRegistrations(token),
          api.getSiteSettings(),
          api.getHealth(),
        ])

      if (!active) return

      if (dashRes.status === 'fulfilled') setDashboardData(dashRes.value)
      if (hlthRes.status === 'fulfilled') setHealthInfo(hlthRes.value)

      setCourses(COURSES)
      setMatCourseId(COURSES[0].id)
      setStuCourse(COURSES[0].title)
      setCertCourse(COURSES[0].title)

      if (stuRes.status === 'fulfilled') setStudents(stuRes.value.students || [])
      if (matRes.status === 'fulfilled') setMaterials(matRes.value.materials || [])
      if (vidRes.status === 'fulfilled') setVideos(vidRes.value.videos || [])
      if (galRes.status === 'fulfilled') setGalleryPhotos(galRes.value.photos || [])
      if (certRes.status === 'fulfilled') setCertificates(certRes.value.certificates || [])
      if (notifRes.status === 'fulfilled') setNotifications(notifRes.value.notifications || [])
      if (regRes.status === 'fulfilled') setRegistrations(regRes.value.registrations || [])
      if (setRes.status === 'fulfilled') setSiteSettings(setRes.value.settings || null)
    }

    fetchAdminData()
    return () => {
      active = false
    }
  }, [token])

  const refreshDashboard = async () => {
    if (!token) return
    try {
      const dashRes = await api.getAdminDashboard(token)
      setDashboardData(dashRes)
    } catch {
      // Ignore
    }
  }

  const runAdminAction = async ({ loadingTitle, loadingSubtitle, successTitle }, actionFn) => {
    setError('')
    setStatusMsg('')
    setBusyModal({
      status: 'loading',
      title: loadingTitle || 'Processing...',
      subtitle: loadingSubtitle || 'Please wait while we upload and confirm...',
    })
    try {
      const resultMsg = await actionFn()
      if (resultMsg) setStatusMsg(resultMsg)
      setBusyModal({
        status: 'success',
        title: successTitle || 'Confirmed!',
        subtitle: resultMsg || 'Operation completed successfully.',
      })
      setTimeout(() => {
        setBusyModal(null)
      }, 1200)
    } catch (err) {
      setBusyModal(null)
      setError(err.message)
      if (String(err?.message).includes('timed out')) {
        api.listStudents(token).then((res) => setStudents(res.students || [])).catch(() => {})
      }
    }
  }

  const handleAdminLogin = async (e) => {
    e.preventDefault()
    await runAdminAction(
      {
        loadingTitle: 'Signing In...',
        loadingSubtitle: 'Verifying administrator credentials...',
        successTitle: 'Signed In!',
      },
      async () => {
        const res = await api.adminLogin(email, password)
        localStorage.setItem(ADMIN_TOKEN_KEY, res.token)
        setToken(res.token)
        setAdmin(res.user)
        setPassword('')
        return 'Welcome back to Smart Admin Console.'
      }
    )
  }

  const handleLogout = () => {
    const currentToken = token
    localStorage.removeItem(ADMIN_TOKEN_KEY)
    setToken('')
    setAdmin(null)
    setAuthChecking(false)
    setActiveTab('overview')
    setSidebarOpen(false)
    setFormOpen(false)
    setError('')
    setStatusMsg('')
    setCourses([])
    setStudents([])
    setMaterials([])
    setVideos([])
    setGalleryPhotos([])
    setCertificates([])
    setNotifications([])
    setRegistrations([])
    setDashboardData(null)
    if (currentToken) {
      api.adminLogout(currentToken).catch(() => {})
    }
  }

  const resetCourseForm = () => {
    setEditingCourseId(null)
    setCrsTitle('')
    setCrsCategory('Office & Basics')
    setCrsDuration('3 months')
    setCrsLevel('Beginner')
    setCrsMode('Classroom / Online')
    setCrsPrice('₹4,500')
    setCrsDesc('')
    setCrsHighlights('')
    setCrsFeatured(true)
    setCrsImage(null)
    setFormOpen(false)
  }

  const handleSaveCourse = async (e) => {
    e.preventDefault()
    await runAdminAction(
      {
        loadingTitle: editingCourseId ? 'Updating Course...' : 'Creating Course...',
        loadingSubtitle: 'Uploading course details and image, please wait...',
        successTitle: editingCourseId ? 'Course Updated!' : 'Course Added!',
      },
      async () => {
        const fd = new FormData()
        fd.append('title', crsTitle)
        fd.append('category', crsCategory)
        fd.append('duration', crsDuration)
        fd.append('level', crsLevel)
        fd.append('mode', crsMode)
        fd.append('price', crsPrice)
        fd.append('description', crsDesc)
        fd.append('highlights', crsHighlights)
        fd.append('featured', String(crsFeatured))
        if (crsImage) fd.append('image', crsImage)

        let msg = ''
        if (editingCourseId) {
          const res = await api.updateCourse(token, editingCourseId, fd)
          setCourses((prev) => prev.map((c) => (c.id === editingCourseId ? res.course : c)))
          msg = `Updated course "${res.course.title}".`
        } else {
          const res = await api.createCourse(token, fd)
          setCourses((prev) => [res.course, ...prev])
          if (!matCourseId) setMatCourseId(res.course.id)
          msg = `Course "${res.course.title}" added successfully.`
        }
        resetCourseForm()
        refreshDashboard()
        return msg
      }
    )
  }

  const resetStudentForm = () => {
    setEditingStudentId(null)
    setStuName('')
    setStuPhone('')
    setStuParentName('')
    setStuParentPhone('')
    setStuEmail('')
    setStuBatch('Morning 9 AM')
    setStuPass('')
    setFormOpen(false)
  }

  const handleSaveStudent = async (editingId, formData, onReset) => {
    await runAdminAction(
      {
        loadingTitle: editingId ? 'Updating Student...' : 'Registering Student...',
        loadingSubtitle: 'Uploading documents and saving student profile, please wait...',
        successTitle: editingId ? 'Student Updated!' : 'Student Registered!',
      },
      async () => {
        let msg = ''
        if (editingId) {
          const res = await api.updateStudent(token, editingId, formData)
          setStudents((prev) => prev.map((s) => (s.id === editingId ? res.student : s)))
          msg = `Updated student ${res.student.studentId}.`
        } else {
          const res = await api.createStudent(token, formData)
          setStudents((prev) => [res.student, ...prev])
          const mailInfo = res.emailNotification?.sent
            ? ` Welcome notification sent to ${res.emailNotification.to}.`
            : ''
          msg = `Student ${res.student.name} (${res.student.studentId}) has been registered.${mailInfo}`
        }
        if (onReset) onReset()
        refreshDashboard()
        return msg
      }
    )
  }

  const resetMaterialForm = () => {
    setEditingMaterialId(null)
    setMatTitle('')
    setMatCategory('Notes')
    setMatDesc('')
    setMatFile(null)
    setFormOpen(false)
  }

  const handleSaveMaterial = async (e) => {
    e.preventDefault()
    await runAdminAction(
      {
        loadingTitle: editingMaterialId ? 'Updating Course PDF...' : 'Uploading Course PDF...',
        loadingSubtitle: 'Uploading PDF to cloud storage and confirming...',
        successTitle: editingMaterialId ? 'PDF Updated!' : 'PDF Uploaded!',
      },
      async () => {
        const fd = new FormData()
        fd.append('title', matTitle)
        const selectedCourse = courses.find((c) => c.id === matCourseId)
        const resolvedCourseName = selectedCourse?.title || matCourseFallback || 'OS-CIT'
        fd.append('course', resolvedCourseName)
        if (matCourseId && /^[a-f\d]{24}$/i.test(matCourseId)) {
          fd.append('courseId', matCourseId)
        }
        fd.append('category', matCategory)
        fd.append('description', matDesc)
        if (matFile) fd.append('file', matFile)

        let msg = ''
        if (editingMaterialId) {
          const res = await api.updateMaterial(token, editingMaterialId, fd)
          setMaterials((prev) =>
            prev.map((m) => (m.id === editingMaterialId ? res.material : m))
          )
          msg = `Updated material "${res.material.title}".`
        } else {
          const res = await api.uploadMaterial(token, fd)
          setMaterials((prev) => [res.material, ...prev])
          msg = `Uploaded PDF material "${res.material.title}" under "${res.material.course}".`
        }
        resetMaterialForm()
        refreshDashboard()
        return msg
      }
    )
  }

  const resetVideoForm = () => {
    setEditingVideoId(null)
    setVidSourceType('youtube')
    setVidTitle('')
    setVidSection('Studio')
    setVidCategory('YouTube Channel')
    setVidCourse('')
    setVidYoutubeUrl('')
    setVidFile(null)
    setVidThumbFile(null)
    setFormOpen(false)
  }

  const handleSaveVideo = async (e) => {
    e.preventDefault()
    setVideoUploading(true)
    await runAdminAction(
      {
        loadingTitle: editingVideoId ? 'Updating Video...' : 'Uploading Video...',
        loadingSubtitle: 'Uploading video and thumbnail to cloud storage, please wait...',
        successTitle: editingVideoId ? 'Video Updated!' : 'Video Published!',
      },
      async () => {
        try {
          let msg = ''
          if (vidSourceType === 'cloudinary' && !editingVideoId && vidFile && vidThumbFile) {
            let usedDirect = false
            try {
              const [vidSig, thumbSig] = await Promise.all([
                api.getVideoUploadSignature(token, 'video'),
                api.getVideoUploadSignature(token, 'thumbnail'),
              ])
              const [uploadedVid, uploadedThumb] = await Promise.all([
                api.uploadDirectToCloudinary(vidFile, vidSig, 'video'),
                api.uploadDirectToCloudinary(vidThumbFile, thumbSig, 'image'),
              ])
              const secs = Number(uploadedVid.duration) || 0
              const duration =
                secs > 0
                  ? `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}`
                  : ''

              const res = await api.uploadVideo(token, {
                title: vidTitle,
                section: vidSection,
                category: vidCategory,
                course: vidCourse,
                sourceType: 'cloudinary',
                videoUrl: uploadedVid.secure_url,
                thumbnailUrl: uploadedThumb.secure_url,
                cloudinaryPublicId: uploadedVid.public_id,
                duration,
              })
              setVideos((prev) => [res.video, ...prev])
              msg = `Uploaded video "${res.video.title}" with thumbnail.`
              usedDirect = true
            } catch (directErr) {
              if (!String(directErr.message).includes('Route not found')) {
                throw directErr
              }
            }

            if (!usedDirect) {
              const fd = new FormData()
              fd.append('title', vidTitle)
              fd.append('section', vidSection)
              fd.append('category', vidCategory)
              fd.append('course', vidCourse)
              fd.append('sourceType', 'cloudinary')
              fd.append('video', vidFile)
              fd.append('thumbnail', vidThumbFile)
              const res = await api.uploadVideo(token, fd)
              setVideos((prev) => [res.video, ...prev])
              msg = `Uploaded video "${res.video.title}" with thumbnail.`
            }
          } else {
            const fd = new FormData()
            fd.append('title', vidTitle)
            fd.append('section', vidSection)
            fd.append('category', vidCategory)
            fd.append('course', vidCourse)
            fd.append('sourceType', vidSourceType)
            if (vidSourceType === 'youtube') {
              fd.append('youtubeUrl', vidYoutubeUrl)
            } else if (vidFile) {
              fd.append('video', vidFile)
            }
            if (vidThumbFile) {
              fd.append('thumbnail', vidThumbFile)
            }

            if (editingVideoId) {
              const res = await api.updateVideo(token, editingVideoId, fd)
              setVideos((prev) => prev.map((v) => (v.id === editingVideoId ? res.video : v)))
              msg = `Updated video "${res.video.title}".`
            } else {
              const res = await api.uploadVideo(token, fd)
              setVideos((prev) => [res.video, ...prev])
              msg = `Added video "${res.video.title}" with thumbnail.`
            }
          }
          resetVideoForm()
          refreshDashboard()
          return msg
        } finally {
          setVideoUploading(false)
        }
      }
    )
  }

  const resetGalleryForm = () => {
    setEditingGalleryId(null)
    setGalTitle('')
    setGalCategory('Computer Lab')
    setGalCaption('')
    setGalFile(null)
    setFormOpen(false)
  }

  const resetCertForm = () => {
    setEditingCertId(null)
    setCertNo('')
    setCertStudentId('')
    setCertStudentName('')
    setCertGrade('A+')
    setCertIssueDate(new Date().toISOString().slice(0, 10))
    setCertRemarks('')
    setCertFile(null)
    setFormOpen(false)
  }

  const handleSaveCertificate = async (e) => {
    e.preventDefault()
    await runAdminAction(
      {
        loadingTitle: editingCertId ? 'Updating Certificate...' : 'Issuing Certificate...',
        loadingSubtitle: 'Uploading certificate file and saving record, please wait...',
        successTitle: editingCertId ? 'Certificate Updated!' : 'Certificate Issued!',
      },
      async () => {
        const fd = new FormData()
        if (certNo.trim()) fd.append('certificateNo', certNo.trim())
        fd.append('studentId', certStudentId)
        fd.append('studentName', certStudentName)
        fd.append('course', certCourse)
        fd.append('grade', certGrade)
        fd.append('issueDate', certIssueDate)
        fd.append('remarks', certRemarks)
        if (certFile) fd.append('file', certFile)

        let msg = ''
        if (editingCertId) {
          const res = await api.updateCertificate(token, editingCertId, fd)
          setCertificates((prev) =>
            prev.map((c) => (c.id === editingCertId ? res.certificate : c))
          )
          msg = `Updated certificate ${res.certificate.certificateNo}.`
        } else {
          const res = await api.uploadCertificate(token, fd)
          setCertificates((prev) => [res.certificate, ...prev])
          msg = `Issued certificate ${res.certificate.certificateNo} for ${res.certificate.studentName} (${res.certificate.studentId}).`
        }
        resetCertForm()
        refreshDashboard()
        return msg
      }
    )
  }

  const handleSaveGallery = async (e) => {
    e.preventDefault()
    await runAdminAction(
      {
        loadingTitle: editingGalleryId ? 'Updating Photo...' : 'Uploading Gallery Photo...',
        loadingSubtitle: 'Uploading photo to cloud storage, please wait...',
        successTitle: editingGalleryId ? 'Photo Updated!' : 'Photo Uploaded!',
      },
      async () => {
        const fd = new FormData()
        fd.append('title', galTitle)
        fd.append('category', galCategory)
        fd.append('caption', galCaption)
        if (galFile) fd.append('image', galFile)

        let msg = ''
        if (editingGalleryId) {
          const res = await api.updateGalleryPhoto(token, editingGalleryId, fd)
          setGalleryPhotos((prev) =>
            prev.map((p) => (p.id === editingGalleryId ? res.photo : p))
          )
          msg = `Updated gallery photo "${res.photo.title}".`
        } else {
          const res = await api.uploadGalleryPhoto(token, fd)
          setGalleryPhotos((prev) => [...prev, res.photo])
          msg = `Uploaded gallery photo "${res.photo.title}" to Cloudinary.`
        }
        resetGalleryForm()
        refreshDashboard()
        return msg
      }
    )
  }

  const resetNotificationForm = () => {
    setEditingNotifId(null)
    setNotifTitle('')
    setNotifSection('Batch')
    setNotifCourseOrBatch('')
    setNotifDetails('')
    setNotifIsActive(true)
    setNotifStartAt('')
    setNotifEndAt('')
    setNotifDuration('0')
    setNotifDelay('1')
    setNotifCtaText('Explore Courses')
    setNotifCtaLink('/academy')
    setNotifExistingImageUrl('')
    setNotifRemoveImage(false)
    setNotifFile(null)
    setFormOpen(false)
  }

  const handleSaveNotification = async (e) => {
    e.preventDefault()
    await runAdminAction(
      {
        loadingTitle: editingNotifId ? 'Updating Notification...' : 'Creating Notification...',
        loadingSubtitle: 'Saving popup notification settings, please wait...',
        successTitle: editingNotifId ? 'Notification Updated!' : 'Notification Created!',
      },
      async () => {
        const fd = new FormData()
        fd.append('title', notifTitle)
        fd.append('sectionType', notifSection)
        fd.append('courseOrBatch', notifCourseOrBatch)
        fd.append('details', notifDetails)
        fd.append('isActive', String(notifIsActive))
        if (notifStartAt) fd.append('startAt', new Date(notifStartAt).toISOString())
        if (notifEndAt) fd.append('endAt', new Date(notifEndAt).toISOString())
        fd.append('displayDurationSeconds', notifDuration || '0')
        fd.append('delaySeconds', notifDelay || '1')
        fd.append('ctaText', notifCtaText)
        fd.append('ctaLink', notifCtaLink)
        if (notifFile) fd.append('image', notifFile)
        if (editingNotifId && notifRemoveImage) fd.append('removeImage', 'true')

        let msg = ''
        if (editingNotifId) {
          const res = await api.updateNotification(token, editingNotifId, fd)
          setNotifications((prev) =>
            prev.map((n) => (n.id === editingNotifId ? res.notification : n))
          )
          msg = `Updated popup notification "${res.notification.title}".`
        } else {
          const res = await api.createNotification(token, fd)
          setNotifications((prev) => [res.notification, ...prev])
          msg = `Created popup notification "${res.notification.title}".`
        }
        resetNotificationForm()
        return msg
      }
    )
  }

  const handleReplaceCredentials = async (e) => {
    e.preventDefault()
    await runAdminAction(
      {
        loadingTitle: 'Updating Credentials...',
        loadingSubtitle: 'Saving new admin credentials, please wait...',
        successTitle: 'Credentials Updated!',
      },
      async () => {
        const res = await api.replaceAdminCredentials(token, {
          currentPassword: currPass,
          newName: newName || undefined,
          newEmail: newEmail || undefined,
          newPassword: newPass || undefined,
        })
        localStorage.setItem(ADMIN_TOKEN_KEY, res.token)
        setToken(res.token)
        setAdmin(res.user)
        setCurrPass('')
        setNewName('')
        setNewEmail('')
        setNewPass('')
        return 'Admin credentials updated successfully.'
      }
    )
  }

  const busyOverlayElement = busyModal ? (
    <div className="admin-busy-backdrop" role="status" aria-live="polite" aria-busy={busyModal.status === 'loading'}>
      <div className="admin-busy-card">
        {busyModal.status === 'loading' ? (
          <div className="admin-busy-spinner" aria-hidden="true" />
        ) : (
          <div className="admin-busy-check" aria-hidden="true">✓</div>
        )}
        <h3>{busyModal.title}</h3>
        {busyModal.subtitle && <p>{busyModal.subtitle}</p>}
      </div>
    </div>
  ) : null

  if (!admin) {
    return (
      <AdminLoginView
        authChecking={authChecking}
        token={token}
        error={error}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        onSubmit={handleAdminLogin}
        busyOverlayElement={busyOverlayElement}
      />
    )
  }

  const selectableCourseNames =
    courses.length > 0 ? courses.map((c) => c.title) : COURSES.map((c) => c.title)

  const navItems = [
    { id: 'overview', label: 'Dashboard', count: null },
    { id: 'materials', label: 'Course PDFs', count: materials.length },
    { id: 'students', label: 'Students', count: students.length },
    { id: 'gallery', label: 'Gallery', count: galleryPhotos.length },
    { id: 'videos', label: 'Videos', count: videos.length },
    { id: 'certificates', label: 'Certificates', count: certificates.length },
    { id: 'notifications', label: 'Notifications', count: notifications.length },
    { id: 'registrations', label: 'Registrations', count: registrations.length },
    { id: 'account', label: 'Settings', count: null },
  ]

  const currentNav = navItems.find((item) => item.id === activeTab) || navItems[0]

  const selectTab = (id, openFormDirectly = false) => {
    setActiveTab(id)
    setSidebarOpen(false)
    setError('')
    setStatusMsg('')
    setSearchTerm('')
    setFormOpen(openFormDirectly)
  }

  const query = searchTerm.trim().toLowerCase()
  const filteredCourses = courses.filter(
    (c) => !query || c.title.toLowerCase().includes(query) || c.category.toLowerCase().includes(query)
  )
  const filteredMaterials = materials.filter(
    (m) => !query || m.title.toLowerCase().includes(query) || m.course.toLowerCase().includes(query)
  )
  const filteredStudents = students.filter(
    (s) =>
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.studentId.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query)
  )
  const filteredVideos = videos.filter(
    (v) => !query || v.title.toLowerCase().includes(query) || v.section.toLowerCase().includes(query)
  )
  const filteredGallery = galleryPhotos.filter(
    (g) => !query || g.title.toLowerCase().includes(query) || g.category.toLowerCase().includes(query)
  )
  const filteredCertificates = certificates.filter(
    (c) =>
      !query ||
      c.certificateNo.toLowerCase().includes(query) ||
      c.studentId.toLowerCase().includes(query) ||
      c.studentName.toLowerCase().includes(query) ||
      c.course.toLowerCase().includes(query)
  )
  const filteredNotifications = notifications.filter(
    (n) =>
      !query ||
      n.title.toLowerCase().includes(query) ||
      (n.courseOrBatch || '').toLowerCase().includes(query) ||
      (n.sectionType || '').toLowerCase().includes(query)
  )
  const filteredRegistrations = registrations.filter(
    (r) =>
      !query ||
      r.registrationNo.toLowerCase().includes(query) ||
      r.fullName.toLowerCase().includes(query) ||
      r.mobile.toLowerCase().includes(query) ||
      r.course.toLowerCase().includes(query)
  )

  return (
    <div className="flex min-h-screen bg-[#f4f7fb] text-[#0f214d] font-['Inter',system-ui,sans-serif]">
      {busyOverlayElement}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#091534]/50 backdrop-blur-[2px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col justify-between bg-[#0B1F3A] text-white shadow-xl transition-all duration-300 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${sidebarCollapsed ? 'lg:-ml-[250px]' : ''}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <div className="flex items-center gap-3">
            <img
              src={logoImg}
              alt="Smart Logo"
              className="h-9 w-9 rounded-full bg-white p-0.5 object-contain"
            />
            <div className="leading-tight">
              <strong className="block text-sm font-extrabold text-white">Smart</strong>
              <span className="block text-[11px] font-semibold text-amber-300">Admin Console</span>
            </div>
          </div>
          <button
            type="button"
            className="rounded-lg p-1 text-xl leading-none text-slate-300 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            ×
          </button>
        </div>

        <nav
          className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
          aria-label="Admin dashboard navigation"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#1d4ed8] font-bold text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <AdminSidebarIcon id={item.id} />
                  <span>{item.label}</span>
                </span>
                {item.count !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-200'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 truncate">
            <strong className="block truncate text-xs font-extrabold text-white">
              {admin.name || 'Academy Admin'}
            </strong>
            <span className="block truncate text-[11px] text-slate-300">{admin.email}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="rounded-lg border border-white/20 bg-white/5 px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-white/15"
            >
              View Website
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-rose-400/35 bg-rose-500/15 px-2.5 py-1.5 text-[11px] font-bold text-rose-200 transition-colors hover:bg-rose-500/25"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-base text-[#0f214d] hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>
            <button
              type="button"
              className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-base text-[#0f214d] hover:bg-slate-100 lg:inline-flex"
              aria-label={sidebarCollapsed ? 'Show sidebar' : 'Hide sidebar'}
              title={sidebarCollapsed ? 'Show sidebar' : 'Hide sidebar'}
              onClick={() => setSidebarCollapsed((prev) => !prev)}
            >
              ☰
            </button>
            <div>
              <h1 className="text-lg leading-tight font-extrabold text-[#0f214d] sm:text-xl">
                {currentNav.label}
              </h1>
              <p className="text-xs text-slate-500">Smart Computer Academy &amp; Creative Studio</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-600">
              DB: {healthInfo?.database || 'SCA'}
            </span>
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                healthInfo?.cloudinaryConfigured
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border border-amber-200 bg-amber-50 text-amber-700'
              }`}
            >
              Cloudinary: {healthInfo?.cloudinaryConfigured ? 'Ready' : 'Setup Needed'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {error && (
            <div
              className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700"
              role="alert"
            >
              <span>{error}</span>
              <button
                type="button"
                className="text-base leading-none text-rose-500 hover:text-rose-800"
                aria-label="Dismiss alert"
                onClick={() => setError('')}
              >
                ×
              </button>
            </div>
          )}
          {statusMsg && (
            <div
              className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700"
              role="status"
            >
              <span>✓ {statusMsg}</span>
              <button
                type="button"
                className="text-base leading-none text-emerald-600 hover:text-emerald-900"
                aria-label="Dismiss message"
                onClick={() => setStatusMsg('')}
              >
                ×
              </button>
            </div>
          )}

          {activeTab === 'overview' && (
            <AdminOverviewTab
              admin={admin}
              dashboardData={dashboardData}
              healthInfo={healthInfo}
              courses={courses}
              materials={materials}
              students={students}
              galleryPhotos={galleryPhotos}
              videos={videos}
              certificates={certificates}
              notifications={notifications}
              registrations={registrations}
              breakdownChart={breakdownChart}
              setBreakdownChart={setBreakdownChart}
              selectTab={selectTab}
            />
          )}

          {activeTab === 'materials' && (
            <AdminMaterialsTab
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              formOpen={formOpen}
              setFormOpen={setFormOpen}
              resetMaterialForm={resetMaterialForm}
              handleSaveMaterial={handleSaveMaterial}
              editingMaterialId={editingMaterialId}
              setEditingMaterialId={setEditingMaterialId}
              matTitle={matTitle}
              setMatTitle={setMatTitle}
              courses={courses}
              matCourseId={matCourseId}
              setMatCourseId={setMatCourseId}
              matCourseFallback={matCourseFallback}
              setMatCourseFallback={setMatCourseFallback}
              selectableCourseNames={selectableCourseNames}
              matCategory={matCategory}
              setMatCategory={setMatCategory}
              matDesc={matDesc}
              setMatDesc={setMatDesc}
              setMatFile={setMatFile}
              filteredMaterials={filteredMaterials}
              onDeleteMaterial={(m) =>
                runAdminAction(
                  {
                    loadingTitle: 'Deleting PDF...',
                    loadingSubtitle: `Removing "${m.title}"...`,
                    successTitle: 'PDF Deleted!',
                  },
                  async () => {
                    await api.deleteMaterial(token, m.id)
                    setMaterials((prev) => prev.filter((item) => item.id !== m.id))
                    refreshDashboard()
                    return `Study material "${m.title}" has been deleted.`
                  }
                )
              }
            />
          )}

          {activeTab === 'students' && (
            <AdminStudentsTab
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              formOpen={formOpen}
              setFormOpen={setFormOpen}
              selectableCourseNames={selectableCourseNames}
              onSaveStudent={handleSaveStudent}
              filteredStudents={filteredStudents}
              onToggleStudentStatus={(s) =>
                runAdminAction(
                  {
                    loadingTitle: 'Updating Status...',
                    loadingSubtitle: `Updating ${s.studentId}...`,
                    successTitle: 'Status Updated!',
                  },
                  async () => {
                    const res = await api.updateStudentStatus(token, s.id, !s.isActive)
                    setStudents((prev) =>
                      prev.map((item) => (item.id === s.id ? res.student : item))
                    )
                    refreshDashboard()
                    return `Student ${s.studentId} is now ${res.student.isActive ? 'Active' : 'Inactive'}.`
                  }
                )
              }
              onDeleteStudent={(s) =>
                runAdminAction(
                  {
                    loadingTitle: 'Removing Student...',
                    loadingSubtitle: `Deleting ${s.name} (${s.studentId})...`,
                    successTitle: 'Student Removed!',
                  },
                  async () => {
                    await api.deleteStudent(token, s.id)
                    setStudents((prev) => prev.filter((item) => item.id !== s.id))
                    refreshDashboard()
                    return `Student ${s.name} (${s.studentId}) has been removed.`
                  }
                )
              }
            />
          )}

          {activeTab === 'videos' && (
            <AdminVideosTab
              videoListTab={videoListTab}
              setVideoListTab={setVideoListTab}
              vidSourceType={vidSourceType}
              setVidSourceType={setVidSourceType}
              filteredVideos={filteredVideos}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              formOpen={formOpen}
              setFormOpen={setFormOpen}
              resetVideoForm={resetVideoForm}
              handleSaveVideo={handleSaveVideo}
              editingVideoId={editingVideoId}
              setEditingVideoId={setEditingVideoId}
              vidTitle={vidTitle}
              setVidTitle={setVidTitle}
              vidSection={vidSection}
              setVidSection={setVidSection}
              vidCategory={vidCategory}
              setVidCategory={setVidCategory}
              vidCourse={vidCourse}
              setVidCourse={setVidCourse}
              vidYoutubeUrl={vidYoutubeUrl}
              setVidYoutubeUrl={setVidYoutubeUrl}
              setVidFile={setVidFile}
              setVidThumbFile={setVidThumbFile}
              videoUploading={videoUploading}
              onDeleteVideo={(v) =>
                runAdminAction(
                  {
                    loadingTitle: 'Deleting Video...',
                    loadingSubtitle: `Removing "${v.title}"...`,
                    successTitle: 'Video Deleted!',
                  },
                  async () => {
                    await api.deleteVideo(token, v.id)
                    setVideos((prev) => prev.filter((item) => item.id !== v.id))
                    refreshDashboard()
                    return `Video "${v.title}" has been deleted.`
                  }
                )
              }
            />
          )}

          {activeTab === 'gallery' && (
            <AdminGalleryTab
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              formOpen={formOpen}
              setFormOpen={setFormOpen}
              resetGalleryForm={resetGalleryForm}
              handleSaveGallery={handleSaveGallery}
              editingGalleryId={editingGalleryId}
              setEditingGalleryId={setEditingGalleryId}
              galTitle={galTitle}
              setGalTitle={setGalTitle}
              galCategory={galCategory}
              setGalCategory={setGalCategory}
              galCaption={galCaption}
              setGalCaption={setGalCaption}
              setGalFile={setGalFile}
              filteredGallery={filteredGallery}
              onDeleteGalleryPhoto={(p) =>
                runAdminAction(
                  {
                    loadingTitle: 'Deleting Photo...',
                    loadingSubtitle: `Removing "${p.title}"...`,
                    successTitle: 'Photo Deleted!',
                  },
                  async () => {
                    await api.deleteGalleryPhoto(token, p.id)
                    setGalleryPhotos((prev) => prev.filter((item) => item.id !== p.id))
                    refreshDashboard()
                    return `Gallery photo "${p.title}" has been deleted.`
                  }
                )
              }
            />
          )}

          {activeTab === 'certificates' && (
            <AdminCertificatesTab
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              formOpen={formOpen}
              setFormOpen={setFormOpen}
              resetCertForm={resetCertForm}
              handleSaveCertificate={handleSaveCertificate}
              editingCertId={editingCertId}
              setEditingCertId={setEditingCertId}
              students={students}
              certStudentId={certStudentId}
              setCertStudentId={setCertStudentId}
              certStudentName={certStudentName}
              setCertStudentName={setCertStudentName}
              certCourse={certCourse}
              setCertCourse={setCertCourse}
              selectableCourseNames={selectableCourseNames}
              certNo={certNo}
              setCertNo={setCertNo}
              certGrade={certGrade}
              setCertGrade={setCertGrade}
              certIssueDate={certIssueDate}
              setCertIssueDate={setCertIssueDate}
              certRemarks={certRemarks}
              setCertRemarks={setCertRemarks}
              setCertFile={setCertFile}
              filteredCertificates={filteredCertificates}
              onDeleteCertificate={(c) =>
                runAdminAction(
                  {
                    loadingTitle: 'Deleting Certificate...',
                    loadingSubtitle: `Removing "${c.certificateNo}"...`,
                    successTitle: 'Certificate Deleted!',
                  },
                  async () => {
                    await api.deleteCertificate(token, c.id)
                    setCertificates((prev) => prev.filter((item) => item.id !== c.id))
                    refreshDashboard()
                    return `Certificate "${c.certificateNo}" has been deleted.`
                  }
                )
              }
            />
          )}

          {activeTab === 'notifications' && (
            <AdminNotificationsTab
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              formOpen={formOpen}
              setFormOpen={setFormOpen}
              resetNotificationForm={resetNotificationForm}
              handleSaveNotification={handleSaveNotification}
              editingNotifId={editingNotifId}
              setEditingNotifId={setEditingNotifId}
              notifTitle={notifTitle}
              setNotifTitle={setNotifTitle}
              notifSection={notifSection}
              setNotifSection={setNotifSection}
              notifCourseOrBatch={notifCourseOrBatch}
              setNotifCourseOrBatch={setNotifCourseOrBatch}
              selectableCourseNames={selectableCourseNames}
              notifDetails={notifDetails}
              setNotifDetails={setNotifDetails}
              notifIsActive={notifIsActive}
              setNotifIsActive={setNotifIsActive}
              notifStartAt={notifStartAt}
              setNotifStartAt={setNotifStartAt}
              notifEndAt={notifEndAt}
              setNotifEndAt={setNotifEndAt}
              notifDuration={notifDuration}
              setNotifDuration={setNotifDuration}
              notifDelay={notifDelay}
              setNotifDelay={setNotifDelay}
              notifCtaText={notifCtaText}
              setNotifCtaText={setNotifCtaText}
              notifCtaLink={notifCtaLink}
              setNotifCtaLink={setNotifCtaLink}
              notifExistingImageUrl={notifExistingImageUrl}
              setNotifExistingImageUrl={setNotifExistingImageUrl}
              notifRemoveImage={notifRemoveImage}
              setNotifRemoveImage={setNotifRemoveImage}
              setNotifFile={setNotifFile}
              filteredNotifications={filteredNotifications}
              onToggleNotificationStatus={(n) =>
                runAdminAction(
                  {
                    loadingTitle: 'Updating Status...',
                    loadingSubtitle: `Turning "${n.title}" ${n.isActive ? 'OFF' : 'ON'}...`,
                    successTitle: 'Status Updated!',
                  },
                  async () => {
                    const res = await api.toggleNotificationStatus(token, n.id, !n.isActive)
                    setNotifications((prev) =>
                      prev.map((item) => (item.id === n.id ? res.notification : item))
                    )
                    return `Notification "${n.title}" is now ${res.notification.isActive ? 'ON' : 'OFF'}.`
                  }
                )
              }
              onDeleteNotification={(n) =>
                runAdminAction(
                  {
                    loadingTitle: 'Deleting Notification...',
                    loadingSubtitle: `Removing "${n.title}"...`,
                    successTitle: 'Notification Deleted!',
                  },
                  async () => {
                    await api.deleteNotification(token, n.id)
                    setNotifications((prev) => prev.filter((item) => item.id !== n.id))
                    return `Notification "${n.title}" has been deleted.`
                  }
                )
              }
            />
          )}

          {activeTab === 'registrations' && (
            <AdminRegistrationsTab
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              filteredRegistrations={filteredRegistrations}
              onUpdateRegistration={(r, formData) =>
                runAdminAction(
                  {
                    loadingTitle: 'Updating Registration...',
                    loadingSubtitle: `Saving updates for ${r.registrationNo}...`,
                    successTitle: 'Registration Updated!',
                  },
                  async () => {
                    const res = await api.updateRegistration(token, r.id, formData)
                    setRegistrations((prev) =>
                      prev.map((item) => (item.id === r.id ? res.registration : item))
                    )
                    if (res.student) {
                      setStudents((prev) => {
                        const exists = prev.some((s) => s.id === res.student.id)
                        return exists
                          ? prev.map((s) => (s.id === res.student.id ? res.student : s))
                          : [res.student, ...prev]
                      })
                    }
                    refreshDashboard()
                    const studentNote = res.student?.studentId
                      ? ` Student ID ${res.student.studentId} synced to Students.`
                      : ''
                    const mailNote = res.emailNotification?.sent
                      ? ' Approval & login email sent.'
                      : res.emailNotification?.queued
                        ? ' Email is being sent in background.'
                        : ''
                    return `Registration ${r.registrationNo} updated.${studentNote}${mailNote}`
                  }
                )
              }
              onDeleteRegistration={(r) =>
                runAdminAction(
                  {
                    loadingTitle: 'Deleting Registration...',
                    loadingSubtitle: `Removing ${r.registrationNo}...`,
                    successTitle: 'Registration Deleted!',
                  },
                  async () => {
                    await api.deleteRegistration(token, r.id)
                    setRegistrations((prev) => prev.filter((item) => item.id !== r.id))
                    return `Registration ${r.registrationNo} deleted.`
                  }
                )
              }
            />
          )}

          {activeTab === 'account' && (
            <AdminSettingsTab
              admin={admin}
              currPass={currPass}
              setCurrPass={setCurrPass}
              newName={newName}
              setNewName={setNewName}
              newEmail={newEmail}
              setNewEmail={setNewEmail}
              newPass={newPass}
              setNewPass={setNewPass}
              onSubmit={handleReplaceCredentials}
              siteSettings={siteSettings}
              onSaveSiteSettings={(formData) =>
                runAdminAction(
                  {
                    loadingTitle: 'Saving Settings...',
                    loadingSubtitle: 'Uploading payment QR, signature, and stamp...',
                    successTitle: 'Settings Saved!',
                  },
                  async () => {
                    const res = await api.updateSiteSettings(token, formData)
                    setSiteSettings(res.settings)
                    return 'Payment QR, UPI ID, digital signature, and stamp updated.'
                  }
                )
              }
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default AdminDashboardPage
