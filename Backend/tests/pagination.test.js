const test = require('node:test')
const assert = require('node:assert/strict')
const { createApp } = require('../src/app')
const { paginateArray } = require('../src/utils/pagination')

const TEST_SECRET = 'test_secret_key_for_Smart_academy_at_least_32_chars'

test('paginateArray slices items and computes metadata accurately', () => {
  const sample = Array.from({ length: 12 }, (_, idx) => ({ id: idx + 1 }))

  // Without explicit query -> returns all items with pagination metadata
  const allRes = paginateArray(sample, {})
  assert.equal(allRes.items.length, 12)
  assert.equal(allRes.pagination.total, 12)
  assert.equal(allRes.pagination.totalPages, 1)

  // Page 2 with limit 5 -> items 6..10
  const page2 = paginateArray(sample, { page: '2', limit: '5' })
  assert.deepEqual(
    page2.items.map((i) => i.id),
    [6, 7, 8, 9, 10]
  )
  assert.equal(page2.pagination.page, 2)
  assert.equal(page2.pagination.limit, 5)
  assert.equal(page2.pagination.total, 12)
  assert.equal(page2.pagination.totalPages, 3)
  assert.equal(page2.pagination.hasNextPage, true)
  assert.equal(page2.pagination.hasPrevPage, true)

  // Page 3 -> items 11..12
  const page3 = paginateArray(sample, { page: '3', limit: '5' })
  assert.deepEqual(
    page3.items.map((i) => i.id),
    [11, 12]
  )
  assert.equal(page3.pagination.hasNextPage, false)
  assert.equal(page3.pagination.hasPrevPage, true)
})

test('list endpoints return paginated slices and pagination metadata when ?page & ?limit are passed', async () => {
  const sampleCourses = Array.from({ length: 7 }, (_, i) => ({
    id: `c-${i + 1}`,
    title: `Course ${i + 1}`,
    category: 'Office & Basics',
  }))
  const samplePhotos = Array.from({ length: 5 }, (_, i) => ({
    id: `g-${i + 1}`,
    title: `Photo ${i + 1}`,
    category: 'Computer Lab',
  }))
  const sampleVideos = Array.from({ length: 6 }, (_, i) => ({
    id: `v-${i + 1}`,
    title: `Video ${i + 1}`,
    section: 'Studio',
  }))

  const { app } = createApp({
    adminEmail: 'admin@smart.test',
    adminPassword: 'AdminPassword@123',
    jwtSecret: TEST_SECRET,
    dbName: 'SCA',
    courseModel: {
      async listCourses() {
        return sampleCourses
      },
    },
    galleryModel: {
      async listPhotos() {
        return samplePhotos
      },
    },
    videoModel: {
      async listVideos() {
        return sampleVideos
      },
    },
  })

  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s))
  })
  const baseUrl = `http://127.0.0.1:${server.address().port}`

  try {
    const crsRes = await fetch(`${baseUrl}/api/v1/courses?page=2&limit=3`)
    assert.equal(crsRes.status, 200)
    const crsBody = await crsRes.json()
    assert.equal(crsBody.courses.length, 3)
    assert.equal(crsBody.courses[0].id, 'c-4')
    assert.equal(crsBody.pagination.total, 7)
    assert.equal(crsBody.pagination.totalPages, 3)

    const galRes = await fetch(`${baseUrl}/api/v1/gallery?page=2&limit=4`)
    assert.equal(galRes.status, 200)
    const galBody = await galRes.json()
    assert.equal(galBody.photos.length, 1)
    assert.equal(galBody.photos[0].id, 'g-5')
    assert.equal(galBody.pagination.hasNextPage, false)

    const vidRes = await fetch(`${baseUrl}/api/v1/videos?page=1&limit=2`)
    assert.equal(vidRes.status, 200)
    const vidBody = await vidRes.json()
    assert.equal(vidBody.videos.length, 2)
    assert.equal(vidBody.pagination.total, 6)
    assert.equal(vidBody.pagination.hasNextPage, true)
  } finally {
    await new Promise((done) => server.close(done))
  }
})
