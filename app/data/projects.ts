export type ProjectCategory = 'featured' | 'client-requirement';

export interface ProjectItem {
  slug: string;
  category: ProjectCategory;
  title: string;
  description: string;
  details: string[];
  documents?: Array<{
    label: string;
    url: string;
  }>;
  liveUrl?: string;
  coverImage?: string;
  images?: string[];
  videos?: string[];
  tags: string[];
  gradient: string;
}

export const projects: ProjectItem[] = [
  {
    slug: 'gold-scale-monitoring',
    category: 'featured',
    title: 'CES - Gold Trading & Precision Scale Monitoring System',
    description:
      'ร่วมพัฒนาระบบซื้อขายทองคำ ทั้งฝั่งหน้าบ้าน (React 19) และระบบหลังบ้าน (NestJS + PostgreSQL) พร้อมพัฒนาระบบมอนิเตอร์และบันทึกค่าน้ำหนักจากเครื่องชั่งทองคำอัจฉริยะแบบ Real-time และการโยกย้ายฐานข้อมูล (Data Migration)',
    details: [
      'Frontend Development (React 19): ร่วมพัฒนา UI/UX ระบบซื้อขายและส่งคืนทอง (Gold Return) โดยทำระบบซิงค์ข้อมูลน้ำหนักอัตโนมัติ บังคับชั่งน้ำหนักทอง (Weighing Enforcement) และทำระบบป้อนตัวเลขพร้อมตัวคั่นหลักพันรวมถึงการแสดงผลบน PDF',
      'Backend Services (NestJS & Prisma): ร่วมพัฒนาฟังก์ชันคำนวณและซิงค์ข้อมูลยอดชำระเงินคืนค่ากำเหน็จ (Wage Refund), รายการคืนทองชำรุด (Damaged Stock), และการจัดหมวดหมู่ตัวเลือก SKU อัตโนมัติในระดับฐานข้อมูล',
      'Day-Close Calculation (ระบบปิดยอด): ร่วมวิเคราะห์และแก้ไขตรรกะทางบัญชีในระบบปิดยอดประจำวันเกี่ยวกับค่าแรงช่างทองที่จ่ายหลังงวด/ข้ามงวด และจัดการความคลาดเคลื่อน (Tolerance) ในการชำระบัญชีบางส่วน (Partial Settlement)',
      'Hardware IoT Integration: พัฒนาระบบเชื่อมต่อเครื่องชั่งดิจิทัลระดับอุตสาหกรรม (Mettler Toledo) บนหน้าเบราว์เซอร์ด้วย Web Serial API และเขียนสคริปต์ Python CLI (PySerial) ในการสื่อสารผ่านโปรโตคอลมาตรฐาน MT-SICS',
      'Database Security & Authorization: พัฒนาระบบยืนยันตัวตนระดับผู้จัดการ (Manager Authentication) สำหรับการทำรายการชำระบัญชีข้ามธุรกรรม และป้องกันการยกเลิกรายการชำระบัญชีที่เชื่อมโยงกับธุรกรรมที่มีสถานะ Converted'
    ],
    coverImage: '/gold/DD861832-9AD0-4EFB-B634-39E456BCAE87.JPG',
    images: [
      '/gold/DD861832-9AD0-4EFB-B634-39E456BCAE87.JPG'
    ],
    tags: ['React 19', 'NestJS', 'Web Serial API', 'Python & Pandas', 'Data Migration', 'PostgreSQL & Prisma'],
    gradient: 'from-amber-500 to-yellow-600'
  },
  {
    slug: 'restaurant-pos-southern-thailand',
    category: 'featured',
    title: 'Restaurant POS System (ภาคใต้)',
    description:
      'ระบบ POS ร้านอาหารที่พัฒนาครบทั้ง frontend และ backend (พัฒนาเองคนเดียวตลอดโครงการ) ตั้งแต่ระบบสมาชิกและสิทธิ์ผู้ใช้งาน จัดการเมนู/ครัว/โต๊ะ/QR ไปจนถึงระบบชำระเงินครบวงจร รองรับการทำงานหลายสาขา ระบบสมาชิกร้าน ลิ้นชักเงิน/กะแคชเชียร์ และแดชบอร์ดรายงานสำหรับผู้บริหาร (สำหรับสั่งอาหารทดสอบนอกพื้นที่ร้าน ให้ใช้รหัสพนักงาน: 1001)',
    details: [
      'Account, Role & Multi-Branch Access: พัฒนาระบบสมัครสมาชิก เข้าสู่ระบบ จัดการ token/session และกำหนดสิทธิ์เข้าถึงตามบทบาท (เจ้าของร้าน/ผู้ดูแล/พนักงาน/ครัว/เสิร์ฟ/แคชเชียร์) รองรับการทำงานหลายสาขาในระบบเดียว พร้อมระบบผู้ดูแลส่วนกลางสำหรับจัดการข้อมูลร้านและแพ็กเกจการใช้งาน',
      'End-to-End POS Workflow: ครอบคลุมทั้ง Guest Flow (ลูกค้าสแกนโต๊ะสั่งอาหาร จัดการตะกร้า จ่ายเงิน พร้อมตรวจสอบตำแหน่ง/บริบทโต๊ะเพื่อความปลอดภัย) และ Admin Flow (จัดการเมนู หมวดหมู่ ราคา ตัวเลือกเสริม โต๊ะ/ผังร้าน สร้างและดาวน์โหลด QR Code)',
      'Real-time Kitchen & Service Operations: เชื่อมหน้าบ้าน ครัว และจุดชำระเงินเข้าด้วยกันแบบ Real-time ผ่าน Firestore Listeners (ยกระดับจาก SSE เดิม) แยกออเดอร์ตามจุดครัว พร้อมเสียงแจ้งเตือน และระบบเรียกพนักงาน/แจ้งขอจ่ายเงินสดจากหน้าติดตามโต๊ะ',
      'Payment System ครบวงจร: รองรับเงินสด พร้อมเพย์ และ QR ธนาคาร พร้อมอัปโหลด/ตรวจสลิปด้วย OCR รองรับแบ่งจ่ายหลายรอบ เลือกจ่ายบางรายการ หารจ่าย (Split Bill) คำนวณละเอียดระดับทศนิยม และป้องกันการประมวลผลชำระเงินซ้อนกันด้วย Database Transactions/Locking',
      'Cash Drawer, Cashier Shift & Membership: เพิ่มระบบจัดการลิ้นชักเงินและกะแคชเชียร์พร้อมตรวจ PIN พนักงานก่อนทำรายการ รวมถึงระบบสมาชิกร้าน ลงทะเบียน สร้างรหัสสมาชิก ยืนยัน PIN และเชื่อมสมาชิกกับออเดอร์',
      'Dashboard & Reporting: สรุปยอดขาย เงินรับแยกช่องทาง ออเดอร์ ลูกค้า ต้นทุนและกำไร งานสรุปรายวัน/รายสัปดาห์อัตโนมัติ ส่งออก Excel/PDF พร้อมระบบย้ายข้อมูลจาก Firestore ไป BigQuery สำหรับวิเคราะห์เชิงลึก',
      'Hardware Integration (Plug & Play): พัฒนา Local Print Proxy Service ด้วย Node.js แปลงคำสั่งจาก Web POS เป็น ESC/POS สั่งพิมพ์สลิป 80 มม. และเปิดลิ้นชักผ่าน TCP Socket, build เป็น Standalone Executable ด้วย pkg พร้อมเพิ่มแนวทางพิมพ์/เปิดลิ้นชักผ่านเบราว์เซอร์บน Android',
      'Backend & API Architecture: วางโครงสร้าง Backend ด้วย Node.js/Express ร่วมกับ Firebase Functions ยืนยันตัวตนด้วย Firebase Auth (Role Claims) เปลี่ยนเอกสาร API จาก Swagger/OpenAPI มาใช้ Bruno และอัปเกรด Node.js/CI-CD สำหรับ dev/production',
      'UI/UX & Localization: รองรับภาษาไทย อังกฤษ และมลายู ธีมสว่าง/มืด ปรับ UI ให้ใช้งานบนมือถือได้ลื่นไหล พร้อมแปลงภาพเป็น WebP เพื่อลดเวลาโหลด',
      'Bill Comp / Owner Discretion: เพิ่มฟีเจอร์ owner_comp สำหรับบิลอภินันทนาการของเจ้าของร้าน แยกมูลค่าออกจากยอดเงินรับจริงในหน้าชำระเงิน ประวัติ และรายงาน'
    ],
    documents: [
      {
        label: 'ตัวอย่างการใช้งานลูกค้า (Guest Demo) - รหัสพนักงานสั่งอาหาร: 1001',
        url: 'https://warungpos-9e429.web.app/guest/?Id=UTT1cWu772MXhrnORl2kWGion8F3&pid=QLduex0smm'
      }
    ],
    liveUrl: 'https://warungpos-9e429.web.app/',
    coverImage: '/warungpos/warung-4.png',
    images: ['/warungpos/warung-1.png', '/warungpos/warung-2.png', '/warungpos/warung-3.png', '/warungpos/warung-4.png', '/warungpos/IMG_3825.jpg'],
    videos: [
      '/warungpos/3639DC80-987E-4B7A-85D9-7917EB5E6065.mp4',
      '/warungpos/IMG_3828.mp4'
    ],
    tags: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Firebase', 'Firestore', 'BigQuery'],
    gradient: 'from-emerald-500 to-cyan-500'
  },
  {
    slug: 'village-hub-ppld',
    category: 'featured',
    title: 'Village Hub PPLD',
    description:
      'ระบบจัดการข้อมูลหมู่บ้านอัจฉริยะและแพลตฟอร์มเฝ้าระวัง/เตือนภัยน้ำท่วมระดับชุมชน (Next.js 16 + Firebase + Leaflet) ครอบคลุมทั้งการจัดการข้อมูลบ้านและลูกบ้านแบบกำหนดสิทธิ์ (RBAC), ระบบคูปอง QR Code พร้อม Live Lucky Draw และระบบพยากรณ์/ติดตามน้ำท่วมจากข้อมูลดาวเทียม เรดาร์ และสถานีวัดน้ำแบบเรียลไทม์',
    details: [
      'Real-time Flood Monitoring & Early Warning (/flood & /flood-alert): พัฒนาทั้งหน้าวิเคราะห์สำหรับผู้ดูแลและหน้าเตือนภัยสำหรับลูกบ้าน (เปิดดูได้โดยไม่ต้องล็อกอิน) แสดงสถานะเตือนภัย 4 ระดับที่ปรับเกณฑ์จากเหตุการณ์น้ำท่วมจริง พ.ย. 2567 และ พ.ย. 2568 พร้อมรายชื่อบ้านเลขที่เสี่ยงสูง/ปานกลาง',
      'Multi-Source Hydrological & Satellite Data Integration: เชื่อมต่อ API น้ำและฝนหลายแหล่งพร้อม Cache และ Cron เก็บสถิติรายวันอัตโนมัติ (GitHub Actions + Firestore) ได้แก่ ระดับน้ำ/ฝน/เขื่อนบางลางจาก ThaiWater, พยากรณ์ฝน 15 นาที (6 ชม.) และ 51 ฉากทัศน์ 14 วันจาก Open-Meteo (ECMWF IFS & GloFAS), พื้นที่น้ำท่วม 7 วันและน้ำท่วมซ้ำซาก 13 ปีจาก GISTDA, เรดาร์ Sentinel-1 และฝนดาวเทียม NASA GPM IMERG / NASA POWER',
      'Interactive GIS & Leaflet Mapping: ย้ายระบบแผนที่จาก Google Maps มาใช้ Leaflet (react-leaflet) รองรับสลับชั้นข้อมูลแผนที่ถนน ภูมิประเทศ ภาพถ่ายดาวเทียม GISTDA Sphere/Esri, ระดับความสูงพื้นดิน (AWS Terrain Tiles), ความชื้นในดิน และปักหมุดพิกัดบ้านแต่ละหลัง',
      'Resident Flood Reporting: ระบบให้ลูกบ้านส่งรายงานสถานการณ์น้ำท่วมในพื้นที่จริงพร้อมแนบภาพถ่ายและระดับน้ำ เพื่อนำไปแสดงผลร่วมบนแผนที่ผู้ดูแลแบบเรียลไทม์',
      'Households, Villagers & Role-Based Access Control (RBAC): จัดการข้อมูลบ้าน/ลูกบ้าน (CRUD) พร้อมนำเข้าข้อมูลหมู่บ้านจำนวนมาก (/houses/import), ควบคุมสิทธิ์ด้วย Firebase Auth, Next.js Middleware และ Firestore Rules รวมถึงระบบเก็บสถิติผู้เข้าชมรายหน้า (/settings/visitors)',
      'QR Code Coupon & Live Lucky Draw: สร้างคูปองกิจกรรมเป็น QR Code ส่งออก PDF (jsPDF + html2canvas), สแกนตรวจสอบและแลกคูปองด้วยกล้อง (html5-qrcode) พร้อมระบบจับรางวัล Live Lucky Draw ที่ซิงค์สถานะแบบเรียลไทม์'
    ],
    liveUrl: 'https://village-hub-ppld.web.app/',
    coverImage: '/village/flood-dashboard.png',
    images: [
      '/village/flood-dashboard.png',
      '/village/flood-map.png',
      '/village/flood-dam.png',
      '/village/flood-alert.png',
      '/village/lucky-draw.png',
      '/village/home.png',
      '/village/houses.png',
      '/village/houses_map.png',
      '/village/conpons.png',
      '/village/conpons_pdf.png'
    ],
    documents: [
      {
        label: 'หน้าเตือนภัยน้ำท่วมสำหรับลูกบ้าน (เปิดดูได้ไม่ต้องล็อกอิน)',
        url: 'https://village-hub-ppld.web.app/flood-alert'
      },
      {
        label: 'ไฟล์คูปองกิจกรรม (PDF)',
        url: '/village/coupons.pdf'
      }
    ],
    tags: ['Next.js 16', 'TypeScript', 'Firebase', 'Leaflet GIS', 'ThaiWater & GISTDA API', 'NASA / Sentinel-1', 'QR & Lucky Draw'],
    gradient: 'from-blue-500 to-emerald-500'
  },
  {
    slug: 'flood-report-thailand',
    category: 'featured',
    title: 'Flood Report Thailand',
    description:
      'แพลตฟอร์มรายงานสถานการณ์น้ำท่วมในประเทศไทยแบบเรียลไทม์ ช่วยให้ผู้ใช้งานเข้าถึงข้อมูลพื้นที่เสี่ยงและติดตามสถานการณ์ได้สะดวก',
    details: [
      'พัฒนาแพลตฟอร์มสำหรับติดตามและสื่อสารสถานการณ์น้ำท่วมแบบเรียลไทม์ เพื่อช่วยให้ผู้ใช้งานเข้าถึงข้อมูลได้รวดเร็ว',
      'แสดงผลข้อมูลเชิงพื้นที่ผ่านมุมมองแผนที่ เพื่อให้เห็นจุดเสี่ยงและภาพรวมสถานการณ์ในแต่ละพื้นที่ได้ง่ายขึ้น',
      'ออกแบบหน้าใช้งานให้เข้าถึงได้สะดวกทั้งบนมือถือและเดสก์ท็อป เพื่อรองรับการใช้งานในสถานการณ์เร่งด่วน'
    ],
    liveUrl: 'https://floodreport-3b977.web.app/',
    coverImage: '/floodreport/flood-1.png',
    images: [
      '/floodreport/flood-1.png',
      '/floodreport/flood-2.png',
      '/floodreport/flood-3.png',
      '/floodreport/flood-4.png',
      '/floodreport/flood-5.png',
      '/floodreport/flood-6.png'
    ],
    tags: ['Web Application', 'Real-time Data', 'Map'],
    gradient: 'from-cyan-500 to-blue-500'
  },
  {
    slug: 'sca-audit-manager',
    category: 'client-requirement',
    title: 'SCA Audit Manager — ระบบบริหารจัดการแผนตรวจประเมินสาขา',
    description:
      'เว็บแอปพลิเคชันบริหารจัดการแผนการตรวจติดตามความสอดคล้องสาขา (Store Compliance Audit) แยกพอร์ทัลฝั่งผู้ดูแลระบบ (Admin) และฝั่งผู้ตรวจภาคสนาม/พี่เขต (Zone Portal) รองรับมือถือ เวิร์กโฟลว์ขอเปลี่ยนแผน-อนุมัติอัตโนมัติ และส่งออก Excel 365 พร้อม Native Checkbox',
    details: [
      'Dual-Portal Architecture (Admin & Zone Portal): แยกหน้าจอใช้งานระหว่างผู้ดูแลระบบและผู้ตรวจภาคสนาม โดยผู้ตรวจล็อกอินด้วยรหัสพนักงานและกรองข้อมูลฝั่ง Server ให้เห็นเฉพาะแผนตรวจและคำขอของตนเอง รองรับการใช้งานทั้งคอมพิวเตอร์และมือถือ',
      'Audit Plan & Change Request Workflow: รองรับการยื่นคำขอเปลี่ยนแปลงแผนครบ 4 ประเภท (เลื่อนวันตรวจ, เลื่อนเวลาตรวจ, เปลี่ยนผู้ตรวจ 1–4, ยกเลิกการตรวจ) รวมถึงขอเพิ่มร้านใหม่ เมื่อผู้ดูแลอนุมัติระบบจะอัปเดตแผนตรวจหลักใน Google Sheets ให้อัตโนมัติพร้อมบันทึก Audit Trail',
      'KPI Summary & Mobile Work Calendar: แดชบอร์ด KPI 4 การ์ดสรุปสถานะตรวจแล้ว/ยังไม่ตรวจและคำขอรอพิจารณา พร้อมปฏิทินตารางงานรายเดือนแยกสีตามสถานะที่ออกแบบให้ใช้งานบนมือถือได้สะดวก',
      'Post-Audit Notification & Store-Level Confirmation: ระบบแจ้งเตือนอัตโนมัติหลังสิ้นเวลาตรวจ (รอบเช้า/บ่าย/ดึก) พร้อมปุ่มระฆังแจ้งเตือน ยืนยันสถานะ "ตรวจแล้ว" ระดับร้านที่ซิงค์ปิดแจ้งเตือนให้ทั้งทีมตรวจ และโหลดลิงก์แบบฟอร์มหลังตรวจแบบไดนามิก',
      'Excel 365 Export with Native In-Cell Checkbox: พัฒนาระบบส่งออก Excel 2 รูปแบบ (แผนตรวจทั้งหมดตามตัวกรอง และเฉพาะร้านที่เปลี่ยนแปลง) จัดรูปแบบสี/ฟอนต์ตรง Template ต้นฉบับด้วย xlsx-js-style และฝังโครงสร้าง OOXML ผ่าน JSZip ให้ติ๊ก Checkbox ใน Excel 365 ได้จริง',
      'Deployment Workflow: วางโครงสร้างการอัปโหลดและ Deploy แยก Dev/Production ด้วย Google clasp เพื่อควบคุมเวอร์ชันและจัดการโควตาของ Google Apps Script อย่างเป็นระบบ'
    ],
    tags: ['Google Apps Script', 'Google Sheets', 'Bootstrap 5', 'xlsx-js-style & JSZip', 'clasp', 'RBAC & Audit Trail'],
    gradient: 'from-purple-500 to-cyan-500'
  },
  {
    slug: 'school-management-system',
    category: 'client-requirement',
    title: 'ระบบบริหารจัดการโรงเรียน (School Management System)',
    description:
      'เว็บแอปบริหารจัดการโรงเรียนที่เชื่อมต่อ Google Sheets รองรับมือถือ ครอบคลุมทะเบียนนักเรียนมาตรฐานโรงเรียนไทย 4 หมวด ระบบสิทธิ์แอดมิน-ครู (RBAC) ระบบเช็กชื่อรายวัน ระบบเลื่อนชั้น/จบการศึกษา และประวัติการใช้งาน (Audit Log)',
    details: [
      'ทะเบียนนักเรียนมาตรฐานโรงเรียนไทย 4 หมวด: ฟอร์มบันทึก 4 แท็บและหน้าดูรายละเอียดครบทั้งข้อมูลส่วนตัว (คำนวณอายุอัตโนมัติ), การศึกษาและที่อยู่ (อ.1–ม.6), บิดา–มารดา/ผู้ปกครอง และสุขภาพ/การเดินทางพร้อมป้ายเตือนสีแดงสำหรับโรคประจำตัวและการแพ้อาหาร/ยา',
      'Data Integrity & Soft Delete: รองรับ Auto-migrate ข้อมูลเดิมจากโครงสร้างเก่าโดยไม่สูญหาย ใช้ Soft Delete/Archive แทนการลบถาวร และบังคับฟอร์แมต Plain Text สำหรับเลขบัตรประชาชน เบอร์โทร และรหัสไปรษณีย์เพื่อป้องกันเลข 0 นำหน้าหาย',
      'Role-Based Access Control (RBAC): แยกบทบาทผู้ดูแลระบบ (Admin) และครูผู้สอน (Teacher) ผูกห้องประจำชั้น ตรวจสิทธิ์และสถานะบัญชีสดจาก ScriptProperties ทุกครั้งที่เรียก API พร้อมยกเลิกเซสชันอัตโนมัติเมื่อระงับบัญชีหรือรีเซ็ตรหัสผ่าน',
      'Daily Attendance & Student Promotion: ระบบเช็กชื่อรายวันพร้อมปุ่ม "มาทั้งหมด" บันทึกแบบ Batch/Upsert ภายใต้ LockService ป้องกันข้อมูลซ้ำ รวมถึงระบบเลื่อนชั้น/ซ้ำชั้น/จบการศึกษาแบบพรีวิวก่อนยืนยันและเก็บประวัติย้อนหลังรายคน',
      'Security, Audit Log & Automated Testing: เข้ารหัสรหัสผ่านด้วย SHA-256 + Salt บันทึก Audit Log ทุกเหตุการณ์สำคัญ ส่งออก CSV (UTF-8 BOM) พร้อมป้องกัน CSV Formula Injection และมีชุดทดสอบในเครื่องด้วย Node vm'
    ],
    tags: ['Google Apps Script', 'Google Sheets', 'RBAC', 'Audit Log', 'LockService', 'Node.js Testing'],
    gradient: 'from-indigo-500 to-sky-500'
  },
  {
    slug: 'welfare-fund-member-system',
    category: 'client-requirement',
    title: 'ระบบบันทึกข้อมูลสมาชิกกองทุนมรณกรรมสงเคราะห์',
    description:
      'ระบบทะเบียนสมาชิกและการเงินกองทุนมรณกรรมสงเคราะห์สำหรับองค์กรชุมชน ใช้งานผ่านเว็บทั้งมือถือและคอมพิวเตอร์ จัดเก็บข้อมูลใน Google Sheets และเอกสารแนบใน Google Drive พร้อมระบบล็อกอินในตัวโดยผู้ใช้ไม่ต้องมีบัญชี Google',
    details: [
      'ทะเบียนครอบครัวและสมาชิก: เพิ่ม/แก้ไข/ค้นหาครอบครัว (รองรับสมาชิกสูงสุด 10 คนต่อครอบครัว แบ่งเขตพื้นที่ 1–15 พร้อมตัวกรองรายเขต), บันทึกรับค่าสมาชิกรายปี, พิมพ์ใบสมัคร/ใบรับเงิน และแนบไฟล์เอกสารลง Google Drive',
      'ระบบบันทึกจ่ายเงินสงเคราะห์: ค้นหาสมาชิกด้วยชื่อ เลขบัตรประชาชน หรือเลขที่ครอบครัว เพื่อบันทึกการจ่ายเงินสงเคราะห์เมื่อมีผู้เสียชีวิตได้อย่างรวดเร็วและตรวจสอบย้อนหลังได้ครบถ้วน',
      'รายงานและการติดตามยอด: สรุปภาพรวมรายปี สรุปรายเขต รายชื่อค้างจ่ายที่กรองตามเขตได้ ส่งออกข้อมูลเป็น CSV และคัดลอกเบอร์โทรเพื่อติดต่อสมาชิกได้ทันที',
      'Security & Owner-Executed Architecture: เว็บแอปทำงานในนามเจ้าของระบบพร้อมล็อก Google Sheet ไม่ให้แก้ไขตรงและตรวจสิทธิ์ทุกคำขอ (ผู้ดูแล / เจ้าหน้าที่ / ผู้ดูอย่างเดียว) ให้เจ้าหน้าที่ใช้งานได้ปลอดภัยโดยไม่ต้องแชร์ไฟล์ต้นทางหรือใช้บัญชี Google',
      'Dynamic Admin Configuration: หน้าตั้งค่าสำหรับผู้ดูแลเพื่อปรับชื่อกองทุน อัตราค่าสมาชิก/เงินสงเคราะห์ รายชื่อเหรัญญิก เปิด-ปิดการบังคับกรอกเลขบัตรประชาชน และจัดการบัญชีผู้ใช้งานครบวงจร'
    ],
    tags: ['Google Apps Script', 'Google Sheets', 'Google Drive', 'Web App', 'RBAC', 'CSV Export'],
    gradient: 'from-teal-500 to-emerald-500'
  },
  {
    slug: 'digital-receipt-system',
    category: 'client-requirement',
    title: 'ระบบออกและจัดการใบเสร็จรับเงิน (Digital Receipt System)',
    description:
      'ระบบออก จัดเก็บ ค้นหา และพิมพ์ใบเสร็จรับเงินขนาดครึ่ง A4 (A5 แนวนอน) บน Google Apps Script + Google Sheets พร้อมรันเลขที่ใบเสร็จรายปี พ.ศ. อัตโนมัติ แยกสิทธิ์ผู้ใช้งาน และบันทึก Audit Log ครบถ้วน',
    details: [
      'Auto-Running Receipt Numbers & Concurrency Control: ออกเลขที่ใบเสร็จรันตามปี พ.ศ. อัตโนมัติ (เช่น 2569-0001 และรีเซ็ตเป็นปีถัดไปเมื่อขึ้นปีใหม่) ทำงานภายใต้ LockService เพื่อป้องกันเลขที่ใบเสร็จซ้ำเมื่อใช้งานพร้อมกัน',
      'A5 Printable Receipt & Thai Baht Conversion: ออกแบบหน้าพิมพ์ใบเสร็จขนาด A5 แนวนอนที่สะอาดตา รองรับทั้งรายการเดียวและหลายรายการ พร้อมฟังก์ชันแปลงจำนวนเงินเป็นตัวอักษรบาทไทยและวันที่ พ.ศ. อัตโนมัติ',
      'Customizable Branding: ตั้งค่าหัวบิล คำอวยพรท้ายใบ อัปโหลดโลโก้องค์กรและลายเซ็นเหรัญญิกจากหน้าเว็บได้ทันที โดยระบบย่อขนาดภาพอัตโนมัติให้เหมาะสมกับขีดจำกัดเซลล์ของ Google Sheets',
      'Authentication & Role-Based Access: ระบบเข้าสู่ระบบด้วยรหัสผ่านแบบ Salted SHA-256 + Session Token ใน CacheService (หมดอายุ 6 ชั่วโมง), หน้าสร้างผู้ดูแลครั้งแรก (First-time Admin Setup) และแยกสิทธิ์ ADMIN กับ STAFF',
      'Void Soft-Delete, Audit Log & Automated Tests: รองรับการยกเลิกใบเสร็จแบบเก็บประวัติ (VOID) พร้อมระบุเหตุผลและตราประทับโดยไม่ลบแถวเดิม บันทึกประวัติลง AuditLog ป้องกัน Formula Injection และผ่านชุดทดสอบอัตโนมัติครบ 10/10 รายการ'
    ],
    tags: ['Google Apps Script', 'Google Sheets', 'Salted SHA-256', 'RBAC', 'A5 Print Layout', 'Automated Tests'],
    gradient: 'from-violet-500 to-fuchsia-500'
  }
];
