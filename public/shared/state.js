export const state = {
  user: null,
  authMode: 'login',
  page: 'projects',
  loadingProjects: false,
  notice: '',
  noticeType: 'success',
  yarnFilter: 'all',
  yarnSearch: '',
  projects: [],
  yarnItems: [
    {
      id: 1,
      name: 'Moss Stripe Worsted',
      color: 'sage',
      weight: 'worsted',
      type: 'blend',
      note: 'Clean label, ready for swatches.'
    },
    {
      id: 2,
      name: 'Blush Cloud DK',
      color: 'blush',
      weight: 'dk',
      type: 'cotton',
      note: 'Soft palette sample from the latest pull.'
    },
    {
      id: 3,
      name: 'Oat Linen Sport',
      color: 'oat',
      weight: 'sport',
      type: 'linen',
      note: 'Keep for texture studies and future drawings.'
    },
    {
      id: 4,
      name: 'Rose Petal Fingering',
      color: 'rose',
      weight: 'fingering',
      type: 'merino',
      note: 'Light sample for dashboard placeholders.'
    }
  ]
};