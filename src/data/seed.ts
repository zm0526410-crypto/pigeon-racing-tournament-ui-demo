export type Pigeon = {
  id: string
  ringNo: string
  label: string
  banned: boolean
  banReason: string
}

export type Player = {
  id: string
  no: number
  name: string
  location: string
  totalPigeons: number
  days: string[]
  total: string
  banned: boolean
  banReason: string
  pigeons: Pigeon[]
}

export type Tournament = {
  id: string
  slug: string
  title: string
  sidebarLabel: string
  startTime: string
  raceDates: string[]
  players: Player[]
  published: boolean
  banned: boolean
  banReason: string
}

export type Banner = {
  id: string
  title: string
  subtitle: string
  imageUrl: string
  tone: 'slide-a' | 'slide-b' | 'slide-c'
}

export type WeatherCity = {
  id: string
  name: string
  tempC: number
  condition: string
  windKmh: number
  humidity: number
}

export type SiteSettings = {
  siteName: string
  luckMessage: string
  onlineBase: number
  developerCredit: string
}

export type AppData = {
  tournaments: Tournament[]
  homeTournamentId: string
  banners: Banner[]
  weatherCities: WeatherCity[]
  settings: SiteSettings
}

type SeedPlayerInput = Omit<Player, 'banned' | 'banReason' | 'pigeons'> &
  Partial<Pick<Player, 'banned' | 'banReason' | 'pigeons'>>

function asPlayer(p: SeedPlayerInput): Player {
  return {
    ...p,
    banned: p.banned ?? false,
    banReason: p.banReason ?? '',
    pigeons: p.pigeons ?? [],
  }
}

const barnaliSeed: SeedPlayerInput[] = [
  { id: 'b1', no: 1, name: 'Ustad Rukhsar Chat look Wali', location: 'Barnali', totalPigeons: 0, days: ['70:44', '80:08', '91:39', '75:08', '60:29', '73:24', '84:46'], total: '536:18' },
  { id: 'b2', no: 2, name: 'Ch Nasir Ali', location: 'Sahdrian', totalPigeons: 3, days: ['69:11', '64:22', '72:16', '85:28', '71:46', '68:49', '92:27'], total: '524:19', pigeons: [
    { id: 'b2-pg1', ringNo: 'PK-SD-01', label: 'Lead bird', banned: false, banReason: '' },
    { id: 'b2-pg2', ringNo: 'PK-SD-02', label: 'Spare', banned: true, banReason: 'Injured — withdrawn' },
    { id: 'b2-pg3', ringNo: 'PK-SD-03', label: 'Young bird', banned: false, banReason: '' },
  ] },
  { id: 'b3', no: 3, name: 'Ustad Ch Nawaz Zaildar', location: 'Barnali', totalPigeons: 0, days: ['59:49', '74:46', '82:24', '82:06', '64:50', '66:17', '74:50'], total: '505:02' },
  { id: 'b4', no: 4, name: 'Ustad Nasir Chat Rizwan Maher', location: 'Dhola', totalPigeons: 0, days: ['71:21', '62:20', '72:34', '82:40', '61:21', '78:13', '60:31'], total: '489:00' },
  { id: 'b5', no: 5, name: 'Ch Rukhsar Ahmad', location: 'Sahdrian', totalPigeons: 0, days: ['77:52', '51:45', '66:09', '71:31', '72:34', '52:07', '83:42'], total: '475:40' },
  { id: 'b6', no: 6, name: 'Ch Sufiyan & Fezan', location: 'Bhago', totalPigeons: 0, days: ['63:33', '73:19', '61:15', '66:48', '70:21', '60:54', '71:16'], total: '467:26' },
  { id: 'b7', no: 7, name: 'Ustad Qaisar Habib Chat Shaikh Arfan', location: 'Barnali', totalPigeons: 0, days: ['48:05', '62:04', '61:12', '68:40', '72:27', '73:55', '62:54'], total: '449:17' },
  { id: 'b8', no: 8, name: 'Hafeez Nawaz & Naeem Abbass', location: 'Haji Chak', totalPigeons: 0, days: ['64:30', '62:51', '82:44', '78:23', '61:34', '32:23', '64:42'], total: '447:07' },
  { id: 'b9', no: 9, name: 'Qasim Ali', location: 'Haji Chak', totalPigeons: 0, days: ['75:56', '48:51', '79:55', '72:44', '70:14', '48:03', '47:20'], total: '443:03' },
  { id: 'b10', no: 10, name: 'Yasir chohan Chat deray wali', location: 'Bhago', totalPigeons: 0, days: ['49:04', '59:46', '68:04', '62:54', '59:12', '71:13', '72:05'], total: '442:18' },
  { id: 'b11', no: 11, name: 'Ustad Javed Chat Masseran di', location: 'Dhola', totalPigeons: 0, days: ['62:48', '54:33', '53:23', '72:21', '58:13', '59:16', '76:05'], total: '436:39' },
  { id: 'b12', no: 12, name: 'Ch Imran & Rizwan Roniq', location: 'Barnali', totalPigeons: 0, days: ['57:10', '67:10', '66:43', '72:16', '62:00', '52:39', '45:01'], total: '422:59' },
  { id: 'b13', no: 13, name: 'Ch Sajid Ali & Majid Ali', location: 'Dhola', totalPigeons: 0, days: ['67:01', '58:43', '59:18', '67:54', '64:43', '29:44', '54:45'], total: '402:08' },
  { id: 'b14', no: 14, name: 'Ch Naved chat darbar wali', location: 'Sahdrian', totalPigeons: 0, days: ['50:39', '33:51', '78:16', '78:26', '58:20', '53:06', '00:00'], total: '352:38' },
  { id: 'b15', no: 15, name: 'Tasawar Muna & Ali', location: 'Chak Basrian', totalPigeons: 0, days: ['68:03', '35:34', '67:19', '68:23', '81:42', '31:25', '00:00'], total: '352:26' },
  { id: 'b16', no: 16, name: 'Ustad Aslam Doodhi', location: 'Sahdrian', totalPigeons: 0, days: ['66:29', '54:58', '72:40', '57:39', '40:03', '60:07', '00:00'], total: '351:56' },
  { id: 'b17', no: 17, name: 'Bati', location: 'Dhola', totalPigeons: 0, days: ['61:52', '52:44', '76:28', '69:05', '34:16', '33:49', '00:00'], total: '328:14' },
  { id: 'b18', no: 18, name: 'Azam butt', location: 'Sahdrian', totalPigeons: 0, days: ['51:45', '48:56', '67:04', '52:30', '52:39', '47:25', '00:00'], total: '320:19' },
  { id: 'b19', no: 19, name: 'Aqib javed', location: 'Sahdrian', totalPigeons: 0, days: ['50:20', '51:58', '56:12', '62:16', '57:34', '41:01', '00:00'], total: '319:21' },
  { id: 'b20', no: 20, name: 'Mehrana Brothers', location: 'Chak Basrian', totalPigeons: 0, days: ['49:16', '29:22', '67:09', '76:44', '64:08', '00:00', '00:00'], total: '286:39' },
  { id: 'b21', no: 21, name: 'Rameez Romi & Malak Yasir', location: 'Noonanwali', totalPigeons: 0, days: ['61:41', '45:22', '45:11', '58:05', '67:46', '00:00', '00:00'], total: '278:05' },
  { id: 'b22', no: 22, name: 'Javed Tariq chat deray wali', location: 'Barnali', totalPigeons: 0, days: ['32:42', '37:36', '55:55', '56:39', '45:24', '41:23', '00:00'], total: '269:39' },
  { id: 'b23', no: 23, name: 'Ustad Ch Nawaz chat Mian Iqbal', location: 'Barnali', totalPigeons: 0, days: ['42:13', '64:02', '69:48', '39:45', '45:56', '00:00', '00:00'], total: '261:44' },
  { id: 'b24', no: 24, name: 'Ch Ijaz Ahmad', location: 'Barnali', totalPigeons: 0, days: ['56:33', '55:24', '68:00', '71:53', '00:00', '00:00', '00:00'], total: '251:50' },
  { id: 'b25', no: 25, name: 'Ch Arbaz Brothers', location: 'Chak Basrian', totalPigeons: 0, days: ['72:13', '42:46', '52:33', '56:21', '19:34', '00:00', '00:00'], total: '243:27' },
  { id: 'b26', no: 26, name: 'Ch Ali Hamza Khatana', location: 'Bhago', totalPigeons: 0, days: ['62:13', '64:11', '61:53', '53:39', '00:00', '00:00', '00:00'], total: '241:56' },
  { id: 'b27', no: 27, name: 'Ustad Raja Imran Rani chat yaran nal baharan', location: 'Barnali', totalPigeons: 0, days: ['65:45', '53:46', '51:44', '62:55', '00:00', '00:00', '00:00'], total: '234:10' },
  { id: 'b28', no: 28, name: 'Ch Asad & Abdullah', location: 'Barnali', totalPigeons: 0, days: ['48:03', '52:16', '46:11', '59:01', '28:39', '00:00', '00:00'], total: '234:10' },
  { id: 'b29', no: 29, name: 'Ch Shahid Nadeem', location: 'Barnali', totalPigeons: 0, days: ['53:43', '42:44', '55:59', '66:13', '00:00', '00:00', '00:00'], total: '218:39' },
  { id: 'b30', no: 30, name: 'Haider Ali & Atif', location: 'Chak Basrian', totalPigeons: 0, days: ['55:30', '34:14', '58:27', '47:26', '00:00', '00:00', '00:00'], total: '195:37' },
  { id: 'b31', no: 31, name: 'Ch Amir & Sufiyan', location: 'Luqman', totalPigeons: 0, days: ['69:17', '36:47', '54:33', '00:00', '00:00', '00:00', '00:00'], total: '160:37' },
  { id: 'b32', no: 32, name: 'Adnan Aslam', location: 'Haji Chak', totalPigeons: 0, days: ['56:35', '52:22', '31:28', '00:00', '00:00', '00:00', '00:00'], total: '140:25' },
  { id: 'b33', no: 33, name: 'Ikram Gujjar', location: 'Bhago', totalPigeons: 0, days: ['47:53', '32:49', '56:08', '00:00', '00:00', '00:00', '00:00'], total: '136:50' },
  { id: 'b34', no: 34, name: 'Bao Afzal', location: 'Noonanwali', totalPigeons: 0, days: ['57:54', '50:07', '00:00', '00:00', '00:00', '00:00', '00:00'], total: '108:01' },
  { id: 'b35', no: 35, name: 'Sohail Gujjar', location: 'Barnali', totalPigeons: 0, days: ['51:45', '47:22', '00:00', '00:00', '00:00', '00:00', '00:00'], total: '99:07' },
  { id: 'b36', no: 36, name: 'Fahad Gujjar', location: 'Bhago', totalPigeons: 0, days: ['47:57', '49:40', '00:00', '00:00', '00:00', '00:00', '00:00'], total: '97:37' },
  { id: 'b37', no: 37, name: 'Ustad Ch Rukhsar chat Sami ullah', location: 'Noonanwali', totalPigeons: 0, days: ['52:37', '26:30', '00:00', '00:00', '00:00', '00:00', '00:00'], total: '79:07' },
  { id: 'b38', no: 38, name: 'Shahid painch', location: 'Haji Chak', totalPigeons: 0, days: ['55:41', '00:00', '00:00', '00:00', '00:00', '00:00', '00:00'], total: '55:41' },
  {
    id: 'b39',
    no: 39,
    name: 'Ahsan Maher',
    location: 'Chak Basrian',
    totalPigeons: 2,
    days: ['00:00', '00:00', '00:00', '00:00', '00:00', '00:00', '00:00'],
    total: '00:00',
    banned: true,
    banReason: 'Rule violation — demo ban',
    pigeons: [
      {
        id: 'b39-pg1',
        ringNo: 'PK-2026-101',
        label: 'Blue Checker',
        banned: true,
        banReason: 'Late clocking',
      },
      {
        id: 'b39-pg2',
        ringNo: 'PK-2026-102',
        label: 'Dark Splash',
        banned: false,
        banReason: '',
      },
    ],
  },
]

const barnaliPlayers: Player[] = barnaliSeed.map(asPlayer)

const randhirSeed: SeedPlayerInput[] = [
  { id: 'r1', no: 1, name: 'ارتضاد گجر', location: 'رندھیر', totalPigeons: 0, days: ['54:56', '62:56', '75:08', '78:11', '77:23', '78:46', '91:43'], total: '519:03' },
  { id: 'r2', no: 2, name: 'وجاہت گجر', location: 'رندھیر', totalPigeons: 0, days: ['50:46', '57:44', '82:34', '84:43', '67:25', '73:05', '66:37'], total: '482:54' },
  { id: 'r3', no: 3, name: 'نعیم گجر', location: 'رندھیر', totalPigeons: 0, days: ['36:30', '79:16', '77:19', '65:42', '70:14', '64:54', '68:50'], total: '462:45' },
  { id: 'r4', no: 4, name: 'عباس گجر', location: 'رندھیر', totalPigeons: 0, days: ['61:47', '61:34', '78:40', '62:23', '47:10', '37:29', '56:52'], total: '405:55' },
  { id: 'r5', no: 5, name: 'وقار اینڈ عمر', location: 'رندھیر', totalPigeons: 0, days: ['53:01', '60:55', '73:39', '45:41', '70:00', '43:03', '51:58'], total: '398:17' },
  { id: 'r6', no: 6, name: 'فیصل چیچی', location: 'رندھیر', totalPigeons: 0, days: ['33:59', '38:53', '68:03', '67:13', '57:22', '61:02', '69:30'], total: '396:02' },
  { id: 'r7', no: 7, name: 'استاد پرویز', location: 'رندھیر', totalPigeons: 0, days: ['42:30', '71:38', '61:19', '52:19', '64:42', '38:37', '32:44'], total: '363:49' },
  { id: 'r8', no: 8, name: 'یاسین چیچی', location: 'رندھیر', totalPigeons: 0, days: ['42:12', '46:40', '64:32', '64:26', '60:50', '24:34', '36:19'], total: '339:33' },
  { id: 'r9', no: 9, name: 'طیب اینڈ کلیم', location: 'رندھیر', totalPigeons: 0, days: ['44:33', '41:27', '64:35', '62:32', '59:46', '42:34', '00:00'], total: '315:27' },
  { id: 'r10', no: 10, name: 'چھت الم عباس', location: 'رندھیر', totalPigeons: 0, days: ['14:39', '35:19', '46:26', '40:30', '45:57', '48:59', '27:04'], total: '258:54' },
  { id: 'r11', no: 11, name: 'استاد مدثر اینڈ سفیر', location: 'رندھیر', totalPigeons: 0, days: ['55:41', '51:07', '44:42', '00:00', '00:00', '00:00', '00:00'], total: '151:30' },
  { id: 'r12', no: 12, name: 'طیب کالس', location: 'رندھیر', totalPigeons: 0, days: ['50:25', '36:11', '00:00', '00:00', '00:00', '00:00', '00:00'], total: '86:36' },
  { id: 'r13', no: 13, name: 'سلیمان ٹھیکریا', location: 'رندھیر', totalPigeons: 0, days: ['41:29', '44:15', '00:00', '00:00', '00:00', '00:00', '00:00'], total: '85:44' },
  { id: 'r14', no: 14, name: 'غالب گجر', location: 'رندھیر', totalPigeons: 0, days: ['33:01', '39:17', '00:00', '00:00', '00:00', '00:00', '00:00'], total: '72:18' },
]

const randhirPlayers: Player[] = randhirSeed.map(asPlayer)

const sharedDates = [
  '24.04.2026',
  '26.04.2026',
  '28.04.2026',
  '30.04.2026',
  '02.05.2026',
  '04.05.2026',
  '06.05.2026',
]

function stubTournament(
  id: string,
  slug: string,
  title: string,
  sidebarLabel: string,
  samplePlayers: Array<{ name: string; location: string }>,
): Tournament {
  return {
    id,
    slug,
    title,
    sidebarLabel,
    startTime: '05:30:00',
    raceDates: [...sharedDates],
    published: true,
    banned: false,
    banReason: '',
    players: samplePlayers.map((p, i) =>
      asPlayer({
        id: `${id}-p${i + 1}`,
        no: i + 1,
        name: p.name,
        location: p.location,
        totalPigeons: 0,
        days: Array(sharedDates.length).fill('00:00'),
        total: '00:00',
      }),
    ),
  }
}

export const seedData: AppData = {
  homeTournamentId: 'randhir',
  settings: {
    siteName: 'Group Sajnada',
    luckMessage: 'تمام پلیئرز کو بیسٹ آف لک کہتے ہیں۔',
    onlineBase: 4,
    developerCredit: 'Zulqarnain Majeed',
  },
  banners: [
    {
      id: 'bn1',
      title: 'Group Sajnada',
      subtitle: 'Pigeon Flying Tournaments',
      imageUrl: '/banners/banner-1.png',
      tone: 'slide-a',
    },
    {
      id: 'bn2',
      title: 'Final Results Live',
      subtitle: 'Track every race day total',
      imageUrl: '/banners/banner-2.png',
      tone: 'slide-b',
    },
    {
      id: 'bn3',
      title: 'Best of Luck',
      subtitle: 'تمام پلیئرز کو بیسٹ آف لک',
      imageUrl: '/banners/banner-3.png',
      tone: 'slide-c',
    },
  ],
  weatherCities: [
    { id: 'w1', name: 'Kharian', tempC: 31, condition: 'Clear', windKmh: 12, humidity: 42 },
    { id: 'w2', name: 'Gujrat', tempC: 30, condition: 'Partly Cloudy', windKmh: 10, humidity: 45 },
    { id: 'w3', name: 'Gujranwala', tempC: 32, condition: 'Hazy', windKmh: 14, humidity: 48 },
    { id: 'w4', name: 'Sialkot', tempC: 29, condition: 'Cloudy', windKmh: 16, humidity: 55 },
    { id: 'w5', name: 'Jhelum', tempC: 30, condition: 'Clear', windKmh: 11, humidity: 40 },
    { id: 'w6', name: 'Lahore', tempC: 33, condition: 'Hazy', windKmh: 13, humidity: 50 },
    { id: 'w7', name: 'Rawalpindi', tempC: 28, condition: 'Clear', windKmh: 9, humidity: 38 },
  ],
  tournaments: [
    {
      id: 'randhir',
      slug: 'randhir',
      title: '🏆7-روزہ گجر پیجن فلائنگ ٹورنامنٹ بیساکھ رندھیر 🏆',
      sidebarLabel: '🏆گجر پیجن کلب رندھیر 🏆',
      startTime: '05:30:00',
      raceDates: [...sharedDates],
      players: randhirPlayers,
      published: true,
      banned: false,
      banReason: '',
    },
    {
      id: 'barnali',
      slug: '61',
      title: '🏆 Gujjar pigeon Flying Tournament Barnali 🏆',
      sidebarLabel: '🏆 Gujjar pigeon Club Barnali 🏆',
      startTime: '05:30:00',
      raceDates: [...sharedDates],
      players: barnaliPlayers,
      published: true,
      banned: false,
      banReason: '',
    },
    stubTournament('aftab', 'aftab', 'سید آفتاب شاہ میموریل پیجن کلب', 'سید آفتاب شاہ میموریل پیجن کلب', [
      { name: 'Player One', location: 'Club' },
      { name: 'Player Two', location: 'Club' },
    ]),
    stubTournament('bhola', 'bhola', '🌻چوہدری غلام شبیر مرحوم پیجن ٹورنامنٹ بھولہ🌻', '🌻چوہدری غلام شبیر مرحوم پیجن ٹورنامنٹ بھولہ🌻', [
      { name: 'Ch Ghulam Shabbir Memorial', location: 'Bhola' },
    ]),
    stubTournament('sajnada', 'sajnada', '🌺گروپ سجناں دا پیجن فلائنگ ٹورنامنٹ🌺', '🌺گروپ سجناں دا پیجن فلائنگ ٹورنامنٹ🌺', [
      { name: 'Group Player', location: 'Sajnada' },
    ]),
    stubTournament('ittefaq', 'ittefaq', '🌹اتفاق پیجن فلائنگ ٹورنامنٹ جوڑہ🌹', '🌹اتفاق پیجن فلائنگ ٹورنامنٹ جوڑہ🌹', [
      { name: 'Ittefaq Player', location: 'Jorah' },
    ]),
    stubTournament('dostana', 'dostana', '♤♡ دوستانہ پیجن کلب ہیل ♡♤', '♤♡ دوستانہ پیجن کلب ہیل ♡♤', [
      { name: 'Dostana Player', location: 'Hail' },
    ]),
    stubTournament('talla', 'talla', '🌋تلہ پیجن فلائنگ ٹورنامنٹ سنگل پرواز 🌋', '🌋تلہ پیجن فلائنگ ٹورنامنٹ سنگل پرواز 🌋', [
      { name: 'Talla Flyer', location: 'Talla' },
    ]),
    stubTournament('mela', 'mela', '🏆Mela Yaran Da Pigeon Tournament 🏆', '🏆Mela Yaran Da Pigeon Tournament 🏆', [
      { name: 'Mela Player', location: 'Yaran' },
    ]),
    stubTournament('karnana', 'karnana', '🏆ٹھکیدار شفقت مرحوم پیجن فلائنگ ٹورنامنٹ اختر کرنانہ ،🏆', '🏆ٹھکیدار شفقت مرحوم پیجن فلائنگ ٹورنامنٹ اختر کرنانہ ،🏆', [
      { name: 'چوہدری حنیف باہروال', location: 'کرنانہ' },
    ]),
    stubTournament('chechian', 'chechian', '🌻Bilal Memorial Pigeon Flying Tournament Chechian 🌻', '🌻Bilal Memorial Pigeon Flying Tournament Chechian 🌻', [
      { name: 'Bilal Memorial Player', location: 'Chechian' },
    ]),
    stubTournament('denachak', 'denachak', '🕊️فرینڈ پیجن فلائنگ ٹورنامنٹ دینہ چک 🕊️', '🕊️فرینڈ پیجن فلائنگ ٹورنامنٹ دینہ چک 🕊️', [
      { name: 'Friend Flyer', location: 'Dena Chak' },
    ]),
    stubTournament('tulla', 'tulla', '🌺 Tulla Pigeon Flying Club 🌺', '🌺 Tulla Pigeon Flying Club 🌺', [
      { name: 'Tulla Player', location: 'Tulla' },
    ]),
    stubTournament('baghanawala', 'baghanawala', '🌻Ithad pigeon Flying Baghanawala 🌻', '🌻Ithad pigeon Flying Baghanawala 🌻', [
      { name: 'Ithad Player', location: 'Baghanawala' },
    ]),
    stubTournament('shafqat', 'shafqat', '🌻Thekadar Shafqat (late-of) Pigeon Flying Tournament 🌻', '🌻Thekadar Shafqat (late-of) Pigeon Flying Tournament 🌻', [
      { name: 'Shafqat Memorial', location: 'Local' },
    ]),
    stubTournament('ahadewafa', 'ahadewafa', '🫀Ahad e Wafa pigeon Club Shahjahania 🫀', '🫀Ahad e Wafa pigeon Club Shahjahania 🫀', [
      { name: 'Ahad e Wafa Player', location: 'Shahjahania' },
    ]),
  ],
}

export const ADMIN_USER = 'admin'
export const ADMIN_PASS = 'admin123'
export const STORAGE_KEY = 'gs-pigeon-demo-v3'
export const AUTH_KEY = 'gs-pigeon-admin-auth'
