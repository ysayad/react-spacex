export const mockLaunches = [
  {
    id: '5eb87cd9ffd86e000604b32a',
    name: 'FalconSat',
    date_utc: '2006-03-24T22:30:00.000Z',
    success: false,
    flight_number: 1,
    rocket: '5e9d0d95eda69955f709d1eb',
    launchpad: '5e9e4502f5090995de566f86',
    payloads: ['5eb0e4b5b6c3bb0006eeb1e1'],
    details: 'Engine failure at 33 seconds and target not reached',
    links: {
      patch: {
        small: 'https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png',
        large: 'https://images2.imgbox.com/40/e3/GypSkayF_o.png'
      },
      webcast: 'https://www.youtube.com/watch?v=0a_00nJ_Y88',
      article: 'https://www.space.com/2196-spacex-falcon-1-rocket-fails-reach-orbit.html',
      wikipedia: 'https://en.wikipedia.org/wiki/DemoSat'
    }
  },
  {
    id: '5eb87cdaffd86e000604b32b',
    name: 'DemoSat',
    date_utc: '2007-03-21T01:10:00.000Z',
    success: false,
    flight_number: 2,
    rocket: '5e9d0d95eda69955f709d1eb',
    launchpad: '5e9e4502f5090995de566f86',
    payloads: ['5eb0e4b6b6c3bb0006eeb1e2'],
    details: 'Successful first stage burn and target altitude reached',
    links: {
      patch: {
        small: 'https://images2.imgbox.com/be/e7/iNqsqVYM_o.png',
        large: 'https://images2.imgbox.com/4f/e3/I0lkuJ2e_o.png'
      },
      webcast: null,
      article: null,
      wikipedia: 'https://en.wikipedia.org/wiki/DemoSat'
    }
  },
  {
    id: '5eb87cdbffd86e000604b32c',
    name: 'Trailblazer',
    date_utc: '2008-08-03T03:34:00.000Z',
    success: false,
    flight_number: 3,
    rocket: '5e9d0d95eda69955f709d1eb',
    launchpad: '5e9e4502f5090995de566f86',
    payloads: ['5eb0e4b6b6c3bb0006eeb1e3'],
    details: null,
    links: {
      patch: {
        small: null,
        large: null
      },
      webcast: null,
      article: null,
      wikipedia: 'https://en.wikipedia.org/wiki/Trailblazer_(satellite)'
    }
  },
  {
    id: '5eb87cdbffd86e000604b32d',
    name: 'RatSat',
    date_utc: '2008-09-28T23:15:00.000Z',
    success: true,
    flight_number: 4,
    rocket: '5e9d0d95eda69955f709d1eb',
    launchpad: '5e9e4502f5090995de566f86',
    payloads: ['5eb0e4b6b6c3bb0006eeb1e4'],
    details: 'Ratsat was a boilerplate mass simulator',
    links: {
      patch: {
        small: 'https://images2.imgbox.com/e9/c9/T8CfiSYb_o.png',
        large: 'https://images2.imgbox.com/95/39/sRqN7rsv_o.png'
      },
      webcast: null,
      article: null,
      wikipedia: 'https://en.wikipedia.org/wiki/Ratsat'
    }
  },
  {
    id: '5eb87cdcffd86e000604b32e',
    name: 'RazakSAT',
    date_utc: '2009-07-14T03:35:00.000Z',
    success: true,
    flight_number: 5,
    rocket: '5e9d0d95eda69955f709d1eb',
    launchpad: '5e9e4502f5090995de566f86',
    payloads: ['5eb0e4b6b6c3bb0006eeb1e5'],
    details: null,
    links: {
      patch: {
        small: 'https://images2.imgbox.com/ab/5a/Pequxd5d_o.png',
        large: 'https://images2.imgbox.com/4d/2c/tYiBMY1X_o.png'
      },
      webcast: null,
      article: null,
      wikipedia: 'https://en.wikipedia.org/wiki/RazakSAT'
    }
  }
]

export const mockSingleLaunch = mockLaunches[0]
