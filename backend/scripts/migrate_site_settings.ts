import { Pool } from 'pg';
import * as dotenv from 'dotenv';
dotenv.config();

async function main() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    console.log('Checking and creating site_settings table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        id INTEGER PRIMARY KEY DEFAULT 1,
        announcement_text VARCHAR(500) DEFAULT 'เปิดรับสมัครนักศึกษาใหม่ TCAS 2569 รอบ Portfolio',
        announcement_link VARCHAR(500) DEFAULT '/admissions',
        is_announcement_active BOOLEAN DEFAULT TRUE NOT NULL,

        manual_programs_count INTEGER,

        -- Faculty About Info
        about_image_url VARCHAR(500),
        history_founded_year VARCHAR(50) DEFAULT '2546',
        history_content_th TEXT,
        philosophy_th TEXT,
        vision_th TEXT,
        identity_th TEXT,
        uniqueness_th TEXT,
        core_values JSONB,
        missions JSONB,

        structure_deputies JSONB,
        structure_office_units JSONB,
        structure_sections JSONB,
        strategic_plans JSONB,

        updated_at TIMESTAMP DEFAULT NOW() NOT NULL
      );
      ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS structure_sections JSONB;
      ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS about_image_url VARCHAR(500);
      ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS student_club_data JSONB;
    `);

    // Default Seed Data from existing hardcoded values
    const defaultMissions = [
      {
        id: 1,
        title: "ผลิตบัณฑิตที่เป็นนวัตกรมืออาชีพ",
        desc: "มีทักษะเด่น มีความรู้ มีคุณธรรม และตอบสนองต่อการพัฒนาท้องถิ่นอย่างยั่งยืน",
        icon: "Users",
      },
      {
        id: 2,
        title: "ผลิตผลงานวิจัยและงานสร้างสรรค์",
        desc: "เพื่อการนำไปใช้ประโยชน์ในชุมชน ท้องถิ่น ประเทศ และภูมิภาคอาเซียน",
        icon: "FlaskConical",
      },
      {
        id: 3,
        title: "ให้บริการวิชาการแก่สังคม",
        desc: "เพื่อยกระดับคุณภาพชีวิตของประชาชนในท้องถิ่น และประเทศ",
        icon: "HeartHandshake",
      },
      {
        id: 4,
        title: "สืบสานและส่งเสริมศิลปวัฒนธรรม",
        desc: "ทำนุบำรุงและอนุรักษ์ศิลปวัฒนธรรมอันดีงามของท้องถิ่นล้านนาและของชาติ",
        icon: "Landmark",
      },
      {
        id: 5,
        title: "พัฒนาองค์กรแห่งการเรียนรู้ที่มีธรรมาภิบาล",
        desc: "พัฒนาคณะให้เป็นองค์กรแห่งการเรียนรู้ที่มีคุณภาพ มีประสิทธิภาพ และยึดหลักธรรมาภิบาล",
        icon: "ShieldCheck",
      },
    ];

    const defaultCoreValues = [
      {
        title: "นวัตกรรมเพื่อสังคม (Social Innovation)",
        desc: "มุ่งมั่นคิดค้นและประยุกต์ใช้องค์ความรู้เพื่อแก้ปัญหาและยกระดับสังคมอย่างยั่งยืน",
        icon: "Lightbulb",
      },
      {
        title: "ความร่วมมือและการมีส่วนร่วม (Collaboration)",
        desc: "ผสานพลังกับชุมชน เครือข่าย และภาคีทุกภาคส่วนเพื่อขับเคลื่อนการพัฒนาท้องถิ่น",
        icon: "Users",
      },
      {
        title: "ความซื่อสัตย์และธรรมาภิบาล (Integrity & Governance)",
        desc: "ยึดมั่นในความโปร่งใส ความรับผิดชอบ และหลักจริยธรรมในทุกมิติการดำเนินงาน",
        icon: "ShieldCheck",
      },
    ];

    const defaultDeputies = [
      {
        title: "รองคณบดีด้านงานจัดการศึกษา",
        sub: "Education Management",
        desc: "กำกับดูแลงานจัดการศึกษา หลักสูตร และการเรียนการสอนระดับปริญญาตรีและบัณฑิตศึกษา",
        accent: "border-t-4 border-[#C2410C]",
        tag: "Deputy Dean",
      },
      {
        title: "รองคณบดีด้านงานวิจัยและพัฒนา งานฝึกอบรมและบริการวิชาการ",
        sub: "Research, Training & Academic Services",
        desc: "กำกับดูแลงานวิจัย นวัตกรรม งานฝึกอบรม และบริการวิชาการแก่สังคม",
        accent: "border-t-4 border-[#C2410C]",
        tag: "Deputy Dean",
      },
      {
        title: "ผู้ช่วยคณบดีด้านงานจัดการศึกษา (ประกันคุณภาพการศึกษา)",
        sub: "Quality Assurance",
        desc: "กำกับดูแลระบบและกลไกการประกันคุณภาพการศึกษาของคณะ",
        accent: "border-t-4 border-[#0B132B]",
        tag: "Assistant Dean",
      },
      {
        title: "ผู้ช่วยคณบดีด้านงานพัฒนานักศึกษา",
        sub: "Student Affairs",
        desc: "กำกับดูแลกิจกรรมพัฒนานักศึกษา สวัสดิการ และทุนการศึกษา",
        accent: "border-t-4 border-[#0B132B]",
        tag: "Assistant Dean",
      },
      {
        title: "ผู้ช่วยคณบดีด้านงานทำนุบำรุงศิลปะและวัฒนธรรม",
        sub: "Arts & Cultural Preservation",
        desc: "กำกับดูแลงานสืบสานและทำนุบำรุงศิลปวัฒนธรรมล้านนาและท้องถิ่น",
        accent: "border-t-4 border-[#0B132B]",
        tag: "Assistant Dean",
      },
    ];

    const defaultOfficeUnits = [
      {
        name: "งานบริหารงานทั่วไป",
        en: "General Administration (สำนักงานคณบดี)",
        desc: "รับผิดชอบงานสารบรรณ ธุรการ บุคลากร อาคารสถานที่ และสำนักงานคณบดี",
      },
      {
        name: "งานจัดการศึกษา",
        en: "Education Management",
        desc: "รับผิดชอบงานบริการการศึกษา ระดับปริญญาตรี และระดับบัณฑิตศึกษา",
      },
      {
        name: "งานวิจัยและบริการวิชาการ",
        en: "Research & Academic Services",
        desc: "ส่งเสริมและสนับสนุนโครงการวิจัย งานฝึกอบรม และบริการวิชาการแก่ชุมชน",
      },
      {
        name: "งานพัฒนานักศึกษา",
        en: "Student Development",
        desc: "จัดกิจกรรมเสริมหลักสูตร ทุนการศึกษา และพัฒนานักศึกษา",
      },
      {
        name: "งานทำนุบำรุงศิลปวัฒนธรรม",
        en: "Arts & Culture Preservation",
        desc: "อนุรักษ์ สืบสาน และเผยแพร่ศิลปวัฒนธรรมท้องถิ่นล้านนา",
      },
    ];

    const defaultStrategicPlans = [
      {
        id: "1",
        number: "01",
        badge: "ยุทธศาสตร์ที่ 1",
        name: "การยกระดับคุณภาพการศึกษา",
        desc: "Elevating Education Quality",
        icon: "GraduationCap",
        summary:
          "มุ่งผลิตบัณฑิตนวัตกรมืออาชีพ ทักษะสูง ตอบโจทย์การพัฒนาพื้นที่ พร้อมหลักสูตรปริญญาและคลังหน่วยกิต (Credit Bank)",
        color: "from-amber-500 to-[#C2410C]",
        borderHover: "hover:border-[#C2410C]",
        accentBg: "bg-amber-50 text-[#C2410C]",
        objectives: [
          "พัฒนาและปรับปรุงหลักสูตรให้ทันสมัยตอบสนองความต้องการของผู้เรียนและตลาดแรงงาน",
          "จัดการเรียนรู้เชิงรุก (Active Learning) และเสริมสร้างทักษะแห่งศตวรรษที่ 21",
        ],
        kpis: [
          "ร้อยละของบัณฑิตที่มีงานทำหรือประกอบอาชีพอิสระภายใน 1 ปี ไม่น้อยกว่า 90%",
          "หลักสูตรผ่านการประเมินคุณภาพการศึกษาตามเกณฑ์ AUN-QA 100%",
        ],
      },
      {
        id: "2",
        number: "02",
        badge: "ยุทธศาสตร์ที่ 2",
        name: "การพัฒนางานวิจัย นวัตกรรม และงานสร้างสรรค์",
        desc: "Research, Innovation, and Creative Works",
        icon: "Lightbulb",
        summary:
          "ส่งเสริมงานวิจัยเชิงสร้างสรรค์เพื่อแก้ปัญหาชุมชนอย่างมีส่วนร่วม และยกระดับขีดความสามารถนักวิจัยสู่สากล (Talent Mobility)",
        color: "from-[#C2410C] to-[#9A3412]",
        borderHover: "hover:border-[#C2410C]",
        accentBg: "bg-orange-50 text-[#C2410C]",
        objectives: [
          "สร้างและบูรณาการงานวิจัยกับชุมชนและภาคีเครือข่าย",
          "ผลักดันการเผยแพร่ผลงานวิจัยในระดับชาติและนานาชาติ",
        ],
        kpis: [
          "จำนวนผลงานวิจัยที่นำไปใช้ประโยชน์ในชุมชนและสังคมเพิ่มขึ้นไม่น้อยกว่า 15% ต่อปี",
          "จำนวนบทความวิจัยที่ได้รับการตีพิมพ์ในฐานข้อมูล Scopus/TCI กลุ่ม 1",
        ],
      },
      {
        id: "3",
        number: "03",
        badge: "ยุทธศาสตร์ที่ 3",
        name: "การพัฒนาท้องถิ่น",
        desc: "Local Development",
        icon: "Landmark",
        summary:
          "ส่งเสริมการเรียนรู้ตลอดชีวิต (Lifelong Learning) สร้างความร่วมมือจตุรภาคี และหนุนผู้ประกอบการท้องถิ่น (Local Startups)",
        color: "from-[#581C87] to-[#3B0764]",
        borderHover: "hover:border-[#581C87]",
        accentBg: "bg-purple-50 text-[#581C87]",
        objectives: [
          "ส่งเสริมการให้บริการวิชาการเพื่อยกระดับคุณภาพชีวิตของชุมชน",
          "ทำนุบำรุงและอนุรักษ์ศิลปวัฒนธรรมและภูมิปัญญาล้านนา",
        ],
        kpis: [
          "ชุมชนและองค์กรท้องถิ่นได้รับการถ่ายทอดเทคโนโลยีหรือองค์ความรู้ไม่น้อยกว่า 20 ชุมชนต่อปี",
          "ความพึงพอใจของชุมชนต่อโครงการพัฒนาท้องถิ่นไม่น้อยกว่า 90%",
        ],
      },
      {
        id: "4",
        number: "04",
        badge: "ยุทธศาสตร์ที่ 4",
        name: "การพัฒนาระบบ กลไก และการบริหารจัดการ",
        desc: "System, Mechanism, and Management Development",
        icon: "Cog",
        summary:
          "ปฏิรูประบบการบริหารจัดการตามหลักธรรมาภิบาล ยกระดับสู่มาตรฐานสากล (AUN-QA) และสร้างองค์กรแห่งความสุข (Happy Organization)",
        color: "from-slate-700 to-[#0B132B]",
        borderHover: "hover:border-[#0B132B]",
        accentBg: "bg-slate-100 text-[#0B132B]",
        objectives: [
          "พัฒนาระบบการบริหารงานบุคคล การเงิน และพัสดุให้มีประสิทธิภาพและโปร่งใส",
          "นำเทคโนโลยีดิจิทัลมาใช้ในการบริหารและบริการการศึกษา (Digital Transformation)",
        ],
        kpis: [
          "ผลการประเมินคุณธรรมและความโปร่งใส (ITA) อยู่ในระดับผ่านดีเยี่ยม",
          "ความพึงพอใจของบุคลากรต่อบรรยากาศและสภาพแวดล้อมการทำงานไม่น้อยกว่า 85%",
        ],
      },
    ];

    const historyContent = `คณะสังคมศาสตร์ ได้ก่อตั้งมาตั้งแต่ปี พ.ศ. 2546 โดยเป็นหน่วยงานที่อยู่ภายใต้โครงสร้างภายในของมหาวิทยาลัย มีหน้าที่และการบริหารจัดการศึกษาเทียบเท่ากับหน่วยงานที่อยู่ในโครงสร้างตามกฎหมายของมหาวิทยาลัย

ซึ่งปัจจุบันคณะสังคมศาสตร์ ได้พัฒนาให้มีการเรียนการสอนหลักสูตรต่าง ๆ ทั้งระดับปริญญาตรีและบัณฑิตศึกษา เพื่อตอบสนองต่อการเปลี่ยนแปลงทางเศรษฐกิจ สังคม และสิ่งแวดล้อม ตลอดจนการสร้างบัณฑิตนักปฏิบัติเพื่อรับใช้ชุมชนท้องถิ่นอย่างแท้จริง`;

    const philosophy = "องค์กรแห่งการบูรณาการองค์ความรู้เพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน";
    const vision = "บูรณาการองค์ความรู้ในการผลิตบัณฑิตสู่การเป็นนวัตกรสังคม เพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน";
    const identity = "บัณฑิตนักปฏิบัติ มีจิตสาธารณะ และตอบสนองต่อการพัฒนาท้องถิ่น";
    const uniqueness = "คณะแห่งการบูรณาการองค์ความรู้เพื่อการพัฒนาท้องถิ่นล้านนาสู่อนุภูมิภาคลุ่มน้ำโขง";

    const check = await pool.query('SELECT * FROM site_settings WHERE id = 1');
    if (check.rows.length === 0) {
      console.log('Seeding initial row for site_settings...');
      await pool.query(
        `
        INSERT INTO site_settings (
          id,
          announcement_text,
          announcement_link,
          is_announcement_active,
          history_founded_year,
          history_content_th,
          philosophy_th,
          vision_th,
          identity_th,
          uniqueness_th,
          core_values,
          missions,
          structure_deputies,
          structure_office_units,
          strategic_plans
        ) VALUES (
          1,
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14
        )
      `,
        [
          'เปิดรับสมัครนักศึกษาใหม่ TCAS 2569 รอบ Portfolio',
          '/admissions',
          true,
          '2546',
          historyContent,
          philosophy,
          vision,
          identity,
          uniqueness,
          JSON.stringify(defaultCoreValues),
          JSON.stringify(defaultMissions),
          JSON.stringify(defaultDeputies),
          JSON.stringify(defaultOfficeUnits),
          JSON.stringify(defaultStrategicPlans),
        ]
      );
      console.log('✅ Default site_settings seeded successfully.');
    } else {
      console.log('site_settings row id=1 already exists.');
    }

    const defaultStructureSections = [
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
    ];

    await pool.query(
      `UPDATE site_settings SET structure_deputies = $1, structure_office_units = $2, structure_sections = $3 WHERE id = 1`,
      [
        JSON.stringify(defaultDeputies),
        JSON.stringify(defaultOfficeUnits),
        JSON.stringify(defaultStructureSections),
      ]
    );
    console.log('✅ structure_sections verified/updated.');
  } catch (err) {
    console.error('Migration error:', err);
  } finally {
    await pool.end();
  }
}

main();
