export type Language = 'en' | 'fa';

export interface ProjectLocale {
  title: string;
  category: string;
  badge: string;
  desc: string;
  details: string;
}

export interface ProjectItem {
  id: string;
  image: string;
  en: ProjectLocale;
  fa: ProjectLocale;
}

export const CONTACT_EMAIL = 'ilkaygh95@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/selma-ghoreishi-284273459/';

export const SUBJECT_OPTIONS = [
  'Website Design & Development',
  'Business Digital Solutions',
  'Personal Digital Presence',
  'Creative Digital Experiences',
  'General Inquiry',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'monolith-editorial',
    image: '/src/assets/images/study_editorial_platform_1798506327536.jpg',
    en: {
      title: 'Monolith Editorial Platform',
      category: 'Conceptual Study • Web Architecture',
      badge: 'Conceptual Placeholder',
      desc: 'A quiet, typography-led publishing platform designed for independent cultural journals and long-form reading.',
      details:
        'Conceptual studio exploration demonstrating how generous negative space, disciplined serif/sans pairing, and subtle frosted glass navigation support distraction-free reading across desktop and mobile.',
    },
    fa: {
      title: 'پلتفرم تحریریه مونولیت',
      category: 'مطالعه مفهومی • معماری وب',
      badge: 'نمونه مفهومی',
      desc: 'یک پلتفرم نشر دیجیتال آرام و تایپوگرافی‌محور برای نشریات مستقل و مطالعه متون بلند.',
      details:
        'پژوهش مفهومی استودیو که نشان می‌دهد چگونه فضای خالی حساب‌شده، ترکیب دقیق فونت و ناوبری شیشه‌ای ملایم تجربه‌ای خوانا و بدون حواس‌پرتی را در دسکتاپ و موبایل فراهم می‌کند.',
    },
  },
  {
    id: 'atelier-identity',
    image: '/src/assets/images/study_creative_identity_1798506326645.jpg',
    en: {
      title: 'Vespera Personal Presence',
      category: 'Conceptual Study • Personal Identity',
      badge: 'Conceptual Placeholder',
      desc: 'An understated digital portfolio and inquiry hub tailored for independent architects and creative directors.',
      details:
        'Conceptual study exploring modular case-study presentation, restrained burgundy interaction cues, and bilingual layout parity for independent practitioners.',
    },
    fa: {
      title: 'هویت دیجیتال وسپرا',
      category: 'مطالعه مفهومی • پرسونال برندینگ',
      badge: 'نمونه مفهومی',
      desc: 'یک پورتفولیو و پایگاه ارتباطی مینیمال طراحی‌شده برای معماران مستقل و مدیران خلاقیت.',
      details:
        'مطالعه مفهومی برای نمایش ماژولار پروژه‌ها، جزئیات تعاملی زرشکی تیره و هم‌ترازی دو زبانه برای متخصصان مستقل.',
    },
  },
  {
    id: 'kinetix-system',
    image: '/src/assets/images/study_interactive_system_1798506327205.jpg',
    en: {
      title: 'Aetheris Digital System',
      category: 'Conceptual Study • Creative Tech',
      badge: 'Conceptual Placeholder',
      desc: 'A modern interactive product showcase pairing matte dark surfaces with tactile frosted-glass controls.',
      details:
        'Conceptual technology experience balancing performance, accessible contrast, and refined geometric structure for emerging digital ventures.',
    },
    fa: {
      title: 'سیستم دیجیتال اتریس',
      category: 'مطالعه مفهومی • فناوری خلاقانه',
      badge: 'نمونه مفهومی',
      desc: 'ویترین تعاملی مدرن با ترکیب سطوح مات تیره و کنترل‌های شیشه‌ای مات.',
      details:
        'تجربه مفهومی فناوری که تعادل میان سرعت، کنتراست استاندارد و ساختار هندسی دقیق را برای کسب‌وکارهای دیجیتال به نمایش می‌گذارد.',
    },
  },
];

export const I18N = {
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_services: 'Services',
    nav_projects: 'Projects',
    nav_contact: 'Contact',
    nav_portal: 'Invitation',
    hero_headline_line1: 'Designing Digital Experiences.',
    hero_headline_line2: 'Building Meaningful Connections.',
    hero_subtext:
      'We bring ideas to life through thoughtful design, modern technology and digital solutions.',
    hero_cta_work: 'Explore Our Work',
    hero_cta_connect: "Let's Connect",
    hero_card_kicker: 'Independent Studio',
    hero_card_body:
      'Digital design, modern web architecture, and purposeful identity systems crafted for businesses, creators, and independent professionals.',
    hero_stat_1_label: 'Focus',
    hero_stat_1_val: 'Design & Tech',
    hero_stat_2_label: 'Languages',
    hero_stat_2_val: 'EN / فارسی',
    about_kicker: 'Philosophy',
    about_title: 'Thoughtful Ideas, Built to Endure',
    about_p1:
      'At ILKORA, we believe great digital experiences begin with thoughtful ideas.',
    about_p2:
      'We combine creative thinking, purposeful design and technology to create digital experiences that are both meaningful and functional.',
    about_p3:
      'Our approach focuses on understanding people, solving problems and building digital identities that stand out.',
    services_kicker: 'Capabilities',
    services_title: 'Studio Services',
    services_subtitle:
      'Focused digital craft tailored for businesses, creators, and independent professionals.',
    srv_1_title: 'Website Design & Development',
    srv_1_desc:
      'Design and develop modern, responsive websites tailored to individual business needs.',
    srv_1_cta: 'Start a Web Project',
    srv_2_title: 'Business Digital Solutions',
    srv_2_desc:
      'Help businesses establish and improve their digital presence through practical and creative digital solutions.',
    srv_2_cta: 'Explore Business Solutions',
    srv_3_title: 'Personal Digital Presence',
    srv_3_desc:
      'Create professional online identities for freelancers, creators and independent professionals.',
    srv_3_cta: 'Build Your Presence',
    srv_4_title: 'Creative Digital Experiences',
    srv_4_desc:
      'Develop visually engaging and functional digital experiences that combine creativity and technology.',
    srv_4_cta: 'Discuss a Concept',
    work_kicker: 'Selected Work',
    work_title: 'Conceptual Studio Studies',
    work_subtitle:
      "Conceptual directions demonstrating ILKORA's approach to typography, interaction, and digital architecture.",
    process_kicker: 'Methodology',
    process_title: 'Our Process',
    proc_1_title: 'Discovery',
    proc_1_desc: "Understanding the client's needs, goals and vision.",
    proc_2_title: 'Strategy',
    proc_2_desc: 'Planning the direction and defining the right solution.',
    proc_3_title: 'Design',
    proc_3_desc: 'Creating a thoughtful and distinctive visual experience.',
    proc_4_title: 'Development',
    proc_4_desc: 'Turning the approved design into a functional digital product.',
    proc_5_title: 'Delivery',
    proc_5_desc: 'Final review, refinement and project handover.',
    contact_kicker: 'Connect',
    contact_title: "Let's Create Something Meaningful.",
    contact_subtext:
      "Have a project in mind or looking for a digital partner? Let's connect and explore what's possible.",
    contact_email_label: 'Direct Email',
    contact_linkedin_label: 'LinkedIn',
    contact_linkedin_val: 'Selma Ghoreishi',
    form_name: 'Name',
    form_name_placeholder: 'Your full name',
    form_email: 'Email',
    form_email_placeholder: 'you@domain.com',
    form_subject: 'Subject / Project Type',
    form_message: 'Message',
    form_message_placeholder: 'Tell us about your project, timeline, and goals...',
    form_submit: 'Send Inquiry',
    form_success:
      'Thank you. Your inquiry has been sent and we will respond shortly.',
    form_error_prefix: 'Unable to submit right now. Please email us directly at ',
    footer_desc:
      'An independent digital design and creative technology studio crafting thoughtful, functional digital identities.',
    footer_nav_heading: 'Navigation',
    footer_srv_heading: 'Services',
    footer_connect_heading: 'Connect',
    footer_copy: '© 2026 ILKORA Studio. All rights reserved.',
    footer_note: 'Independent Digital Design & Creative Studio',
    modal_cta: 'Discuss a Similar Direction',
    view_details: 'View Concept Details',
    gate_enter: 'Enter Studio',
  },
  fa: {
    nav_home: 'خانه',
    nav_about: 'درباره ما',
    nav_services: 'خدمات',
    nav_projects: 'پروژه‌ها',
    nav_contact: 'تماس',
    nav_portal: 'دعوت‌نامه',
    hero_headline_line1: 'طراحی تجربه‌های دیجیتال.',
    hero_headline_line2: 'ساخت ارتباطات معنادار.',
    hero_subtext:
      'ما ایده‌ها را از طریق طراحی هدفمند، فناوری مدرن و راهکارهای دیجیتال به واقعیت تبدیل می‌کنیم.',
    hero_cta_work: 'مشاهده آثار',
    hero_cta_connect: 'شروع گفتگو',
    hero_card_kicker: 'استودیو مستقل',
    hero_card_body:
      'طراحی دیجیتال، معماری مدرن وب و سیستم‌های هویت بصری هدفمند برای کسب‌وکارها، خالقان محتوا و متخصصان مستقل.',
    hero_stat_1_label: 'تمرکز',
    hero_stat_1_val: 'طراحی و فناوری',
    hero_stat_2_label: 'زبان‌ها',
    hero_stat_2_val: 'EN / فارسی',
    about_kicker: 'فلسفه ما',
    about_title: 'ایده‌های اندیشیده، ساخته برای ماندگاری',
    about_p1:
      'در ILKORA، ما باور داریم تجربه‌های دیجیتال بزرگ از ایده‌های حساب‌شده آغاز می‌شوند.',
    about_p2:
      'ما تفکر خلاقانه، طراحی هدفمند و فناوری را ترکیب می‌کنیم تا تجربه‌های دیجیتالی معنادار و کاربردی بسازیم.',
    about_p3:
      'رویکرد ما بر درک انسان‌ها، حل مسائل و ساخت هویت‌های دیجیتال متمایز متمرکز است.',
    services_kicker: 'توانمندی‌ها',
    services_title: 'خدمات استودیو',
    services_subtitle:
      'طراحی و توسعه دیجیتال متمرکز برای کسب‌وکارها، خالقان محتوا و متخصصان مستقل.',
    srv_1_title: 'طراحی و توسعه وب‌سایت',
    srv_1_desc:
      'طراحی و توسعه وب‌سایت‌های مدرن و واکنش‌گرا متناسب با نیازهای اختصاصی هر کسب‌وکار.',
    srv_1_cta: 'شروع پروژه وب',
    srv_2_title: 'راهکارهای دیجیتال کسب‌وکار',
    srv_2_desc:
      'کمک به کسب‌وکارها برای ایجاد و ارتقای حضور دیجیتال از طریق راهکارهای خلاقانه و کاربردی.',
    srv_2_cta: 'بررسی راهکارها',
    srv_3_title: 'حضور دیجیتال شخصی',
    srv_3_desc:
      'خلق هویت آنلاین حرفه‌ای برای فریلنسرها، خالقان اثر و متخصصان مستقل.',
    srv_3_cta: 'ساخت هویت شخصی',
    srv_4_title: 'تجربه‌های خلاقانه دیجیتال',
    srv_4_desc:
      'توسعه تجربه‌های دیجیتال چشم‌نواز و کاربردی با ترکیب خلاقیت و فناوری.',
    srv_4_cta: 'گفتگو درباره ایده',
    work_kicker: 'آثار برگزیده',
    work_title: 'مطالعات مفهومی استودیو',
    work_subtitle:
      'نمونه‌های مفهومی که رویکرد ILKORA به تایپوگرافی، تعامل و معماری دیجیتال را نمایش می‌دهند.',
    process_kicker: 'روش کار',
    process_title: 'فرآیند ما',
    proc_1_title: 'کشف و شناخت',
    proc_1_desc: 'درک نیازها، اهداف و چشم‌انداز کارفرما.',
    proc_2_title: 'استراتژی',
    proc_2_desc: 'برنامه‌ریزی مسیر و تعریف راهکار مناسب.',
    proc_3_title: 'طراحی',
    proc_3_desc: 'خلق یک تجربه بصری دقیق و متمایز.',
    proc_4_title: 'توسعه',
    proc_4_desc: 'تبدیل طراحی تاییدشده به یک محصول دیجیتال کاربردی.',
    proc_5_title: 'تحویل',
    proc_5_desc: 'بازبینی نهایی، ظریف‌کاری و تحویل پروژه.',
    contact_kicker: 'ارتباط',
    contact_title: 'بیایید چیزی معنادار بسازیم.',
    contact_subtext:
      'پروژه‌ای در ذهن دارید یا به دنبال یک شریک دیجیتال هستید؟ بیایید گفتگو کنیم و امکانات را بررسی کنیم.',
    contact_email_label: 'ایمیل مستقیم',
    contact_linkedin_label: 'لینکدین',
    contact_linkedin_val: 'سلما قریشی',
    form_name: 'نام',
    form_name_placeholder: 'نام و نام خانوادگی شما',
    form_email: 'ایمیل',
    form_email_placeholder: 'you@domain.com',
    form_subject: 'موضوع / نوع پروژه',
    form_message: 'پیام',
    form_message_placeholder: 'درباره پروژه، زمان‌بندی و اهداف خود بنویسید...',
    form_submit: 'ارسال درخواست',
    form_success:
      'پیام شما با موفقیت ارسال شد. به زودی با شما تماس می‌گیریم.',
    form_error_prefix: 'ارسال فرم در این محیط امکان‌پذیر نشد. لطفاً مستقیماً به ',
    footer_desc:
      'یک استودیو مستقل طراحی دیجیتال و فناوری خلاق که هویت‌های دیجیتال کاربردی و معنادار می‌سازد.',
    footer_nav_heading: 'ناوبری',
    footer_srv_heading: 'خدمات',
    footer_connect_heading: 'ارتباط',
    footer_copy: '© ۲۰۲۶ استودیو ILKORA. تمامی حقوق محفوظ است.',
    footer_note: 'استودیو مستقل طراحی دیجیتال و خلاقیت',
    modal_cta: 'گفتگو درباره مسیر مشابه',
    view_details: 'مشاهده جزئیات کانسپت',
    gate_enter: 'ورود به استودیو',
  },
} as const;
