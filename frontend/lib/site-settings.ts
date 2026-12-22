import { getApiBaseUrl } from './api-config';

export interface CoreValueItem {
  title: string;
  desc: string;
  icon?: string;
}

export interface MissionItem {
  id: number;
  title: string;
  desc: string;
  icon?: string;
}

export interface DeputyDeanItem {
  title: string;
  sub?: string;
  desc: string;
  accent?: string;
  tag?: string;
}

export interface DeanOfficeUnitItem {
  name: string;
  en?: string;
  desc: string;
}

export interface StructureSectionItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  tag?: string;
  accent?: string;
}

export interface StructureSection {
  id: string;
  title: string;
  titleEn?: string;
  description?: string;
  displayLayout?: 'cards' | 'list';
  items: StructureSectionItem[];
}

export interface StrategicPlanItem {
  id: string;
  number: string;
  badge: string;
  name: string;
  desc: string;
  icon?: string;
  summary: string;
  color?: string;
  borderHover?: string;
  accentBg?: string;
  objectives?: string[];
  kpis?: string[];
}

export interface StudentClubLeaderItem {
  id: string;
  name: string;
  position: string;
  department?: string;
  duty: string;
  photoUrl?: string | null;
  tier?: 1 | 2 | 3 | 4;
  order?: number;
}

export interface StudentClubData {
  academicYear: string;
  clubNameTh: string;
  clubNameEn?: string;
  slogan?: string;
  vision?: string;
  mission?: string;
  heroImageUrl?: string | null;
  appointmentDocTitle?: string;
  appointmentDocUrl?: string | null;
  workPlanDocTitle?: string;
  workPlanDocUrl?: string | null;
  officeLocation?: string;
  contactEmail?: string;
  facebookUrl?: string;
  instagramUrl?: string;
  lineUrl?: string;
  leaders: StudentClubLeaderItem[];
}

export interface SiteSettings {
  id: number;
  announcementText: string;
  announcementLink: string;
  isAnnouncementActive: boolean;

  manualProgramsCount?: number | null;

  aboutImageUrl?: string | null;
  historyFoundedYear: string;
  historyContentTh: string;
  philosophyTh: string;
  visionTh: string;
  identityTh: string;
  uniquenessTh: string;
  coreValues: CoreValueItem[];
  missions: MissionItem[];

  structureDeputies: DeputyDeanItem[];
  structureOfficeUnits: DeanOfficeUnitItem[];
  structureSections: StructureSection[];
  strategicPlans: StrategicPlanItem[];
  studentClubData?: StudentClubData;

  computedMetrics?: {
    programsCount: number;
  };
  liveDbCounts?: {
    programs: number;
  };
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  announcementText: 'เปิดรับสมัครนักศึกษาใหม่ TCAS 2569 รอบ Portfolio',
  announcementLink: '/admissions',
  isAnnouncementActive: true,

  manualProgramsCount: null,

  aboutImageUrl: null,
  historyFoundedYear: '2546',
  historyContentTh: `คณะสังคมศาสตร์ ได้ก่อตั้งมาตั้งแต่ปี พ.ศ. 2546 โดยเป็นหน่วยงานที่อยู่ภายใต้โครงสร้างภายในของมหาวิทยาลัย มีหน้าที่และการบริหารจัดการศึกษาเทียบเท่ากับหน่วยงานที่อยู่ในโครงสร้างตามกฎหมายของมหาวิทยาลัย

ซึ่งปัจจุบันคณะสังคมศาสตร์ ได้พัฒนาให้มีการเรียนการสอนหลักสูตรต่าง ๆ ทั้งระดับปริญญาตรีและบัณฑิตศึกษา เพื่อตอบสนองต่อการเปลี่ยนแปลงทางเศรษฐกิจ สังคม และสิ่งแวดล้อม ตลอดจนการสร้างบัณฑิตนักปฏิบัติเพื่อรับใช้ชุมชนท้องถิ่นอย่างแท้จริง`,
  philosophyTh: 'องค์กรแห่งการบูรณาการองค์ความรู้เพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน',
  visionTh:
    'บูรณาการองค์ความรู้ในการผลิตบัณฑิตสู่การเป็นนวัตกรสังคม เพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน',
  identityTh: 'บัณฑิตนักปฏิบัติ มีจิตสาธารณะ และตอบสนองต่อการพัฒนาท้องถิ่น',
  uniquenessTh: 'คณะแห่งการบูรณาการองค์ความรู้เพื่อการพัฒนาท้องถิ่นล้านนาสู่อนุภูมิภาคลุ่มน้ำโขง',

  coreValues: [
    {
      title: 'นวัตกรรมเพื่อสังคม (Social Innovation)',
      desc: 'มุ่งมั่นคิดค้นและประยุกต์ใช้องค์ความรู้เพื่อแก้ปัญหาและยกระดับสังคมอย่างยั่งยืน',
      icon: 'Lightbulb',
    },
    {
      title: 'ความร่วมมือและการมีส่วนร่วม (Collaboration)',
      desc: 'ผสานพลังกับชุมชน เครือข่าย และภาคีทุกภาคส่วนเพื่อขับเคลื่อนการพัฒนาท้องถิ่น',
      icon: 'Users',
    },
    {
      title: 'ความซื่อสัตย์และธรรมาภิบาล (Integrity & Governance)',
      desc: 'ยึดมั่นในความโปร่งใส ความรับผิดชอบ และหลักจริยธรรมในทุกมิติการดำเนินงาน',
      icon: 'ShieldCheck',
    },
  ],

  missions: [
    {
      id: 1,
      title: 'ผลิตบัณฑิตที่เป็นนวัตกรมืออาชีพ',
      desc: 'มีทักษะเด่น มีความรู้ มีคุณธรรม และตอบสนองต่อการพัฒนาท้องถิ่นอย่างยั่งยืน',
      icon: 'Users',
    },
    {
      id: 2,
      title: 'ผลิตผลงานวิจัยและงานสร้างสรรค์',
      desc: 'เพื่อการนำไปใช้ประโยชน์ในชุมชน ท้องถิ่น ประเทศ และภูมิภาคอาเซียน',
      icon: 'FlaskConical',
    },
    {
      id: 3,
      title: 'ให้บริการวิชาการแก่สังคม',
      desc: 'เพื่อยกระดับคุณภาพชีวิตของประชาชนในท้องถิ่น และประเทศ',
      icon: 'HeartHandshake',
    },
    {
      id: 4,
      title: 'สืบสานและส่งเสริมศิลปวัฒนธรรม',
      desc: 'ทำนุบำรุงและอนุรักษ์ศิลปวัฒนธรรมอันดีงามของท้องถิ่นล้านนาและของชาติ',
      icon: 'Landmark',
    },
    {
      id: 5,
      title: 'พัฒนาองค์กรแห่งการเรียนรู้ที่มีธรรมาภิบาล',
      desc: 'พัฒนาคณะให้เป็นองค์กรแห่งการเรียนรู้ที่มีคุณภาพ มีประสิทธิภาพ และยึดหลักธรรมาภิบาล',
      icon: 'ShieldCheck',
    },
  ],

  structureDeputies: [
    {
      title: 'รองคณบดีด้านงานจัดการศึกษา',
      sub: 'Education Management',
      desc: 'กำกับดูแลงานจัดการศึกษา หลักสูตร และการเรียนการสอนระดับปริญญาตรีและบัณฑิตศึกษา',
      accent: 'border-t-4 border-[#C2410C]',
      tag: 'Deputy Dean',
    },
    {
      title: 'รองคณบดีด้านงานวิจัยและพัฒนา งานฝึกอบรมและบริการวิชาการ',
      sub: 'Research, Training & Academic Services',
      desc: 'กำกับดูแลงานวิจัย นวัตกรรม งานฝึกอบรม และบริการวิชาการแก่สังคม',
      accent: 'border-t-4 border-[#C2410C]',
      tag: 'Deputy Dean',
    },
    {
      title: 'ผู้ช่วยคณบดีด้านงานจัดการศึกษา (ประกันคุณภาพการศึกษา)',
      sub: 'Quality Assurance',
      desc: 'กำกับดูแลระบบและกลไกการประกันคุณภาพการศึกษาของคณะ',
      accent: 'border-t-4 border-[#0B132B]',
      tag: 'Assistant Dean',
    },
    {
      title: 'ผู้ช่วยคณบดีด้านงานพัฒนานักศึกษา',
      sub: 'Student Affairs',
      desc: 'กำกับดูแลกิจกรรมพัฒนานักศึกษา สวัสดิการ และทุนการศึกษา',
      accent: 'border-t-4 border-[#0B132B]',
      tag: 'Assistant Dean',
    },
    {
      title: 'ผู้ช่วยคณบดีด้านงานทำนุบำรุงศิลปะและวัฒนธรรม',
      sub: 'Arts & Cultural Preservation',
      desc: 'กำกับดูแลงานสืบสานและทำนุบำรุงศิลปวัฒนธรรมล้านนาและท้องถิ่น',
      accent: 'border-t-4 border-[#0B132B]',
      tag: 'Assistant Dean',
    },
  ],

  structureOfficeUnits: [
    {
      name: 'งานบริหารงานทั่วไป',
      en: 'General Administration (สำนักงานคณบดี)',
      desc: 'รับผิดชอบงานสารบรรณ ธุรการ บุคลากร อาคารสถานที่ และสำนักงานคณบดี',
    },
    {
      name: 'งานจัดการศึกษา',
      en: 'Education Management',
      desc: 'รับผิดชอบงานบริการการศึกษา ระดับปริญญาตรี และระดับบัณฑิตศึกษา',
    },
    {
      name: 'งานวิจัยและบริการวิชาการ',
      en: 'Research & Academic Services',
      desc: 'ส่งเสริมและสนับสนุนโครงการวิจัย งานฝึกอบรม และบริการวิชาการแก่ชุมชน',
    },
    {
      name: 'งานพัฒนานักศึกษา',
      en: 'Student Development',
      desc: 'จัดกิจกรรมเสริมหลักสูตร ทุนการศึกษา และพัฒนานักศึกษา',
    },
    {
      name: 'งานทำนุบำรุงศิลปวัฒนธรรม',
      en: 'Arts & Culture Preservation',
      desc: 'อนุรักษ์ สืบสาน และเผยแพร่ศิลปวัฒนธรรมท้องถิ่นล้านนา',
    },
  ],

  structureSections: [
    {
      id: "executives",
      title: "คณะผู้บริหาร (รองคณบดีและผู้ช่วยคณบดี)",
      titleEn: "Executive Board",
      description: "กำกับดูแลและบริหารงานตามพันธกิจของคณะสังคมศาสตร์ (ที่ปรึกษา: กรรมการผู้ทรงคุณวุฒิ)",
      displayLayout: "cards",
      items: [
        {
          id: "deputy-edu",
          title: "รองคณบดีด้านงานจัดการศึกษา",
          subtitle: "Education Management",
          description: "กำกับดูแลงานจัดการศึกษา หลักสูตร และการเรียนการสอนระดับปริญญาตรีและบัณฑิตศึกษา",
          tag: "Deputy Dean",
          accent: "border-t-4 border-[#C2410C]",
        },
        {
          id: "deputy-research",
          title: "รองคณบดีด้านงานวิจัยและพัฒนา งานฝึกอบรมและบริการวิชาการ",
          subtitle: "Research, Training & Academic Services",
          description: "กำกับดูแลงานวิจัย นวัตกรรม งานฝึกอบรม และบริการวิชาการแก่สังคม",
          tag: "Deputy Dean",
          accent: "border-t-4 border-[#C2410C]",
        },
        {
          id: "assistant-qa",
          title: "ผู้ช่วยคณบดีด้านงานจัดการศึกษา (ประกันคุณภาพการศึกษา)",
          subtitle: "Quality Assurance",
          description: "กำกับดูแลระบบและกลไกการประกันคุณภาพการศึกษาของคณะ",
          tag: "Assistant Dean",
          accent: "border-t-4 border-[#0B132B]",
        },
        {
          id: "assistant-student",
          title: "ผู้ช่วยคณบดีด้านงานพัฒนานักศึกษา",
          subtitle: "Student Affairs",
          description: "กำกับดูแลกิจกรรมพัฒนานักศึกษา สวัสดิการ และทุนการศึกษา",
          tag: "Assistant Dean",
          accent: "border-t-4 border-[#0B132B]",
        },
        {
          id: "assistant-culture",
          title: "ผู้ช่วยคณบดีด้านงานทำนุบำรุงศิลปะและวัฒนธรรม",
          subtitle: "Arts & Cultural Preservation",
          description: "กำกับดูแลงานสืบสานและทำนุบำรุงศิลปวัฒนธรรมล้านนาและท้องถิ่น",
          tag: "Assistant Dean",
          accent: "border-t-4 border-[#0B132B]",
        },
      ],
    },
    {
      id: "divisions",
      title: "กลุ่มงานปฏิบัติการภายในคณะ",
      titleEn: "Operational Divisions",
      description: "5 กลุ่มงานหลักและหน่วยงานย่อยภายใต้โครงสร้างองค์กรคณะสังคมศาสตร์",
      displayLayout: "cards",
      items: [
        {
          id: "div-admin",
          title: "งานบริหารงานทั่วไป",
          subtitle: "หน่วยงานย่อย: สำนักงานคณบดี",
          description: "รับผิดชอบงานสารบรรณ ธุรการ บุคลากร อาคารสถานที่ และการบริหารงานสำนักงานคณบดี",
          tag: "01",
          accent: "border-t-4 border-[#0B132B]",
        },
        {
          id: "div-edu",
          title: "งานจัดการศึกษา",
          subtitle: "หน่วยงานย่อย: ระดับปริญญาตรี, ระดับบัณฑิตศึกษา",
          description: "รับผิดชอบงานบริการการศึกษา หลักสูตร การเรียนการสอนระดับปริญญาตรีและบัณฑิตศึกษา",
          tag: "02",
          accent: "border-t-4 border-[#0B132B]",
        },
        {
          id: "div-research",
          title: "งานวิจัยและบริการวิชาการ",
          subtitle: "Research & Academic Services",
          description: "ส่งเสริมและสนับสนุนโครงการวิจัย งานฝึกอบรม และบริการวิชาการแก่ชุมชน",
          tag: "03",
          accent: "border-t-4 border-[#0B132B]",
        },
        {
          id: "div-student",
          title: "งานพัฒนานักศึกษา",
          subtitle: "Student Development",
          description: "จัดกิจกรรมเสริมหลักสูตร ทุนการศึกษา และพัฒนานักศึกษา",
          tag: "04",
          accent: "border-t-4 border-[#0B132B]",
        },
        {
          id: "div-culture",
          title: "งานทำนุบำรุงศิลปวัฒนธรรม",
          subtitle: "Arts & Culture Preservation",
          description: "อนุรักษ์ สืบสาน และเผยแพร่ศิลปวัฒนธรรมท้องถิ่นล้านนา",
          tag: "05",
          accent: "border-t-4 border-[#0B132B]",
        },
      ],
    },
  ],

  strategicPlans: [
    {
      id: '1',
      number: '01',
      badge: 'ยุทธศาสตร์ที่ 1',
      name: 'การยกระดับคุณภาพการศึกษา',
      desc: 'Elevating Education Quality',
      icon: 'GraduationCap',
      summary:
        'มุ่งผลิตบัณฑิตนวัตกรมืออาชีพ ทักษะสูง ตอบโจทย์การพัฒนาพื้นที่ พร้อมหลักสูตรปริญญาและคลังหน่วยกิต (Credit Bank)',
      color: 'from-amber-500 to-[#C2410C]',
      borderHover: 'hover:border-[#C2410C]',
      accentBg: 'bg-amber-50 text-[#C2410C]',
      objectives: [
        'พัฒนาและปรับปรุงหลักสูตรให้ทันสมัยตอบสนองความต้องการของผู้เรียนและตลาดแรงงาน',
        'จัดการเรียนรู้เชิงรุก (Active Learning) และเสริมสร้างทักษะแห่งศตวรรษที่ 21',
      ],
      kpis: [
        'ร้อยละของบัณฑิตที่มีงานทำหรือประกอบอาชีพอิสระภายใน 1 ปี ไม่น้อยกว่า 90%',
        'หลักสูตรผ่านการประเมินคุณภาพการศึกษาตามเกณฑ์ AUN-QA 100%',
      ],
    },
    {
      id: '2',
      number: '02',
      badge: 'ยุทธศาสตร์ที่ 2',
      name: 'การพัฒนางานวิจัย นวัตกรรม และงานสร้างสรรค์',
      desc: 'Research, Innovation, and Creative Works',
      icon: 'Lightbulb',
      summary:
        'ส่งเสริมงานวิจัยเชิงสร้างสรรค์เพื่อแก้ปัญหาชุมชนอย่างมีส่วนร่วม และยกระดับขีดความสามารถนักวิจัยสู่สากล (Talent Mobility)',
      color: 'from-[#C2410C] to-[#9A3412]',
      borderHover: 'hover:border-[#C2410C]',
      accentBg: 'bg-orange-50 text-[#C2410C]',
      objectives: [
        'สร้างและบูรณาการงานวิจัยกับชุมชนและภาคีเครือข่าย',
        'ผลักดันการเผยแพร่ผลงานวิจัยในระดับชาติและนานาชาติ',
      ],
      kpis: [
        'จำนวนผลงานวิจัยที่นำไปใช้ประโยชน์ในชุมชนและสังคมเพิ่มขึ้นไม่น้อยกว่า 15% ต่อปี',
        'จำนวนบทความวิจัยที่ได้รับการตีพิมพ์ในฐานข้อมูล Scopus/TCI กลุ่ม 1',
      ],
    },
    {
      id: '3',
      number: '03',
      badge: 'ยุทธศาสตร์ที่ 3',
      name: 'การพัฒนาท้องถิ่น',
      desc: 'Local Development',
      icon: 'Landmark',
      summary:
        'ส่งเสริมการเรียนรู้ตลอดชีวิต (Lifelong Learning) สร้างความร่วมมือจตุรภาคี และหนุนผู้ประกอบการท้องถิ่น (Local Startups)',
      color: 'from-[#581C87] to-[#3B0764]',
      borderHover: 'hover:border-[#581C87]',
      accentBg: 'bg-purple-50 text-[#581C87]',
      objectives: [
        'ส่งเสริมการให้บริการวิชาการเพื่อยกระดับคุณภาพชีวิตของชุมชน',
        'ทำนุบำรุงและอนุรักษ์ศิลปวัฒนธรรมและภูมิปัญญาล้านนา',
      ],
      kpis: [
        'ชุมชนและองค์กรท้องถิ่นได้รับการถ่ายทอดเทคโนโลยีหรือองค์ความรู้ไม่น้อยกว่า 20 ชุมชนต่อปี',
        'ความพึงพอใจของชุมชนต่อโครงการพัฒนาท้องถิ่นไม่น้อยกว่า 90%',
      ],
    },
    {
      id: '4',
      number: '04',
      badge: 'ยุทธศาสตร์ที่ 4',
      name: 'การพัฒนาระบบ กลไก และการบริหารจัดการ',
      desc: 'System, Mechanism, and Management Development',
      icon: 'Cog',
      summary:
        'ปฏิรูประบบการบริหารจัดการตามหลักธรรมาภิบาล ยกระดับสู่มาตรฐานสากล (AUN-QA) และสร้างองค์กรแห่งความสุข (Happy Organization)',
      color: 'from-slate-700 to-[#0B132B]',
      borderHover: 'hover:border-[#0B132B]',
      accentBg: 'bg-slate-100 text-[#0B132B]',
      objectives: [
        'พัฒนาระบบการบริหารงานบุคคล การเงิน และพัสดุให้มีประสิทธิภาพและโปร่งใส',
        'นำเทคโนโลยีดิจิทัลมาใช้ในการบริหารและบริการการศึกษา (Digital Transformation)',
      ],
      kpis: [
        'ผลการประเมินคุณธรรมและความโปร่งใส (ITA) อยู่ในระดับผ่านดีเยี่ยม',
        'ความพึงพอใจของบุคลากรต่อบรรยากาศและสภาพแวดล้อมการทำงานไม่น้อยกว่า 85%',
      ],
    },
  ],

  studentClubData: {
    academicYear: '2569',
    clubNameTh: 'สโมสรนักศึกษาคณะสังคมศาสตร์',
    clubNameEn: 'Student Club, Faculty of Social Sciences',
    slogan: 'สร้างสรรค์กิจกรรม พัฒนาทักษะผู้นำ เพื่อสังคมและชุมชนอย่างยั่งยืน',
    vision:
      'เป็นศูนย์กลางการพัฒนานักศึกษาคณะสังคมศาสตร์สู่การเป็นพลเมืองที่มีจิตสาธารณะ ทักษะผู้นำ และความรับผิดชอบต่อสังคม',
    mission:
      'ขับเคลื่อนกิจกรรมพัฒนานักศึกษาที่สอดคล้องกับอัตลักษณ์บัณฑิต ส่งเสริมทักษะวิชาการ ศิลปวัฒนธรรม กีฬา และจิตอาสา พร้อมเป็นตัวแทนรับฟังและประสานเสียงของนักศึกษาในคณะ',
    heroImageUrl: null,
    appointmentDocTitle: 'คำสั่งแต่งตั้งคณะกรรมการสโมสรนักศึกษา ประจำปีการศึกษา 2569',
    appointmentDocUrl: null,
    workPlanDocTitle: 'แผนปฏิบัติการและระเบียบสโมสรนักศึกษาคณะสังคมศาสตร์',
    workPlanDocUrl: null,
    officeLocation: 'ห้องสโมสรนักศึกษา อาคารคณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
    contactEmail: 'smo.soc@crru.ac.th',
    facebookUrl: '',
    instagramUrl: '',
    lineUrl: '',
    leaders: [
      {
        id: 'leader-1',
        name: 'นายกสโมสรนักศึกษา (ตัวอย่าง)',
        position: 'นายกสโมสรนักศึกษา',
        department: 'สาขาวิชารัฐประศาสนศาสตร์ ชั้นปีที่ 3',
        duty: 'กำกับดูแลนโยบายภาพรวมของสโมสรนักศึกษา เป็นผู้แทนนักศึกษาในการประสานงานกับผู้บริหารคณะและองค์กรนักศึกษามหาวิทยาลัย',
        photoUrl: null,
        tier: 1,
        order: 1,
      },
      {
        id: 'leader-2',
        name: 'รองนายกสโมสรนักศึกษา คนที่ 1 (ตัวอย่าง)',
        position: 'รองนายกสโมสรนักศึกษา ฝ่ายบริหาร',
        department: 'สาขาวิชานวัตกรรมการพัฒนาสังคม ชั้นปีที่ 3',
        duty: 'ช่วยเหลือนายกสโมสรฯ ในการบริหารงานภายใน ประสานงานคณะกรรมการบริหารกลาง และติดตามแผนปฏิบัติการประจำปี',
        photoUrl: null,
        tier: 2,
        order: 2,
      },
      {
        id: 'leader-3',
        name: 'รองนายกสโมสรนักศึกษา คนที่ 2 (ตัวอย่าง)',
        position: 'รองนายกสโมสรนักศึกษา ฝ่ายกิจกรรมนักศึกษา',
        department: 'สาขาวิชาสังคมวิทยาและมานุษยวิทยา ชั้นปีที่ 3',
        duty: 'กำกับดูแลการจัดโครงการและกิจกรรมพัฒนานักศึกษาทุกฝ่ายให้สอดคล้องกับอัตลักษณ์บัณฑิตและมาตรฐาน QA',
        photoUrl: null,
        tier: 2,
        order: 3,
      },
      {
        id: 'leader-4',
        name: 'เลขานุการสโมสรนักศึกษา (ตัวอย่าง)',
        position: 'เลขานุการ',
        department: 'สาขาวิชารัฐประศาสนศาสตร์ ชั้นปีที่ 2',
        duty: 'จัดทำหนังสือราชการ บันทึกการประชุม รวบรวมเอกสารโครงการ และจัดเก็บหลักฐานประกอบการประกันคุณภาพการศึกษา',
        photoUrl: null,
        tier: 3,
        order: 4,
      },
      {
        id: 'leader-5',
        name: 'เหรัญญิกสโมสรนักศึกษา (ตัวอย่าง)',
        position: 'เหรัญญิก',
        department: 'สาขาวิชาเศรษฐศาสตร์ประยุกต์ ชั้นปีที่ 2',
        duty: 'จัดทำงบประมาณ ควบคุมการเบิกจ่าย และจัดทำรายงานสรุปบัญชีโครงการของสโมสรนักศึกษาอย่างโปร่งใส',
        photoUrl: null,
        tier: 3,
        order: 5,
      },
      {
        id: 'leader-6',
        name: 'ประชาสัมพันธ์สโมสรนักศึกษา (ตัวอย่าง)',
        position: 'ประชาสัมพันธ์และสื่อสารองค์กร',
        department: 'สาขาวิชาการจัดการทางสังคม ชั้นปีที่ 2',
        duty: 'สื่อสารข้อมูลข่าวสาร ประกาศกิจกรรมของคณะและสโมสรนักศึกษาผ่านช่องทางออนไลน์และสื่อประชาสัมพันธ์ภายในคณะ',
        photoUrl: null,
        tier: 3,
        order: 6,
      },
      {
        id: 'leader-7',
        name: 'หัวหน้าฝ่ายวิชาการ (ตัวอย่าง)',
        position: 'หัวหน้าฝ่ายวิชาการและประกันคุณภาพ',
        department: 'สาขาวิชานวัตกรรมการพัฒนาสังคม ชั้นปีที่ 3',
        duty: 'จัดกิจกรรมเสริมทักษะทางวิชาการ ติวเสริมความรู้ และประสานงานด้านการประเมินคุณภาพการศึกษากับฝ่ายวิชาการคณะ',
        photoUrl: null,
        tier: 4,
        order: 7,
      },
      {
        id: 'leader-8',
        name: 'หัวหน้าฝ่ายศิลปวัฒนธรรม (ตัวอย่าง)',
        position: 'หัวหน้าฝ่ายศิลปวัฒนธรรม',
        department: 'สาขาวิชาสังคมวิทยาและมานุษยวิทยา ชั้นปีที่ 2',
        duty: 'อนุรักษ์ สืบสาน และจัดกิจกรรมทำนุบำรุงศิลปวัฒนธรรมและภูมิปัญญาล้านนา ประจำปีการศึกษา',
        photoUrl: null,
        tier: 4,
        order: 8,
      },
      {
        id: 'leader-9',
        name: 'หัวหน้าฝ่ายกีฬา (ตัวอย่าง)',
        position: 'หัวหน้าฝ่ายกีฬาและนันทนาการ',
        department: 'สาขาวิชารัฐประศาสนศาสตร์ ชั้นปีที่ 2',
        duty: 'จัดกิจกรรมการแข่งขันกีฬาสีสัมพันธ์ การคัดเลือกตัวแทนนักกีฬาคณะ และส่งเสริมสุขภาวะนักศึกษา',
        photoUrl: null,
        tier: 4,
        order: 9,
      },
      {
        id: 'leader-10',
        name: 'หัวหน้าฝ่ายจิตอาสา (ตัวอย่าง)',
        position: 'หัวหน้าฝ่ายจิตอาสาและบำเพ็ญประโยชน์',
        department: 'สาขาวิชานวัตกรรมการพัฒนาสังคม ชั้นปีที่ 2',
        duty: 'ขับเคลื่อนโครงการค่ายอาสาพัฒนาชุมชน กิจกรรมจิตอาสาเพื่อสังคม และความร่วมมือกับองค์กรท้องถิ่น',
        photoUrl: null,
        tier: 4,
        order: 10,
      },
      {
        id: 'leader-11',
        name: 'หัวหน้าฝ่ายสวัสดิการ (ตัวอย่าง)',
        position: 'หัวหน้าฝ่ายสวัสดิการและพิทักษ์สิทธิ์',
        department: 'สาขาวิชาการจัดการทางสังคม ชั้นปีที่ 3',
        duty: 'รับฟังข้อร้องเรียน ดูแลสวัสดิการพื้นฐาน และประสานงานกองทุนหรือทุนการศึกษาเพื่อช่วยเหลือนักศึกษา',
        photoUrl: null,
        tier: 4,
        order: 11,
      },
      {
        id: 'leader-12',
        name: 'หัวหน้าฝ่ายเทคโนโลยีสารสนเทศ (ตัวอย่าง)',
        position: 'หัวหน้าฝ่ายเทคโนโลยีและโสตทัศนูปกรณ์',
        department: 'สาขาวิชาเศรษฐศาสตร์ประยุกต์ ชั้นปีที่ 2',
        duty: 'ดูแลระบบสื่อดิจิทัล การถ่ายทอดสด การบันทึกภาพกิจกรรม และออกแบบกราฟิกประชาสัมพันธ์โครงการ',
        photoUrl: null,
        tier: 4,
        order: 12,
      },
      {
        id: 'leader-13',
        name: 'หัวหน้าฝ่ายวิเทศสัมพันธ์ (ตัวอย่าง)',
        position: 'หัวหน้าฝ่ายเครือข่ายและวิเทศสัมพันธ์',
        department: 'สาขาวิชาสังคมวิทยาและมานุษยวิทยา ชั้นปีที่ 3',
        duty: 'สร้างเครือข่ายความร่วมมือกับสโมสรนักศึกษาต่างคณะ ต่างสถาบัน และกิจกรรมแลกเปลี่ยนนักศึกษานานาชาติ',
        photoUrl: null,
        tier: 4,
        order: 13,
      },
    ],
  },

  computedMetrics: {
    programsCount: 7,
  },
  liveDbCounts: {
    programs: 7,
  },
};

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const baseUrl = getApiBaseUrl();
    const res = await fetch(`${baseUrl}/api/site-settings`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      return DEFAULT_SITE_SETTINGS;
    }

    const data = await res.json();
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...data,
      studentClubData: {
        ...DEFAULT_SITE_SETTINGS.studentClubData,
        ...(data.studentClubData || {}),
        leaders:
          Array.isArray(data.studentClubData?.leaders) && data.studentClubData.leaders.length > 0
            ? data.studentClubData.leaders
            : DEFAULT_SITE_SETTINGS.studentClubData?.leaders || [],
      },
      computedMetrics: {
        ...DEFAULT_SITE_SETTINGS.computedMetrics,
        ...(data.computedMetrics || {}),
      },
      liveDbCounts: {
        ...DEFAULT_SITE_SETTINGS.liveDbCounts,
        ...(data.liveDbCounts || {}),
      },
    };
  } catch (err) {
    console.error('Error fetching site-settings, using fallback:', err);
    return DEFAULT_SITE_SETTINGS;
  }
}
