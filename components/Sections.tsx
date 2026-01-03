"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Badge, Button, Card, Container } from "@/components/ui";
import { Award, BookOpen, CalendarDays, CheckCircle2, Mail, MapPin, Phone, Sparkles, Star, Users } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Card className="p-5 text-center">
      <div className="text-3xl font-black tracking-tight text-slate-900">{value}</div>
      <div className="mt-1 text-sm text-slate-600">{label}</div>
    </Card>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <Card className="p-6">
      <div className="flex items-start gap-3">
        <div className="mt-1 rounded-full bg-slate-900/5 p-2">
          <Sparkles className="h-5 w-5 text-slate-900" />
        </div>
        <div>
          <div className="text-base font-bold text-slate-900">{title}</div>
          <div className="mt-1 text-sm leading-7 text-slate-600">{desc}</div>
        </div>
      </div>
    </Card>
  );
}

function CourseItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <CheckCircle2 className="mt-0.5 h-5 w-5 text-slate-900/80" />
      <div className="text-sm leading-7 text-slate-700">{text}</div>
    </div>
  );
}

export default function Sections() {
  const contact = {
    phone: "09397921384", // از فایل ضمیمه (در صورت نیاز تغییر دهید)
    email: "info@example.com",
    city: "تهران",
  };

  const syllabus = [
    "آشنایی با واژه‌گان تخصصی تشریفات پذیرایی",
    "اصول مهمان‌نوازی",
    "آداب معاشرت و رفتار حرفه‌ای",
    "ویژگی کارکنان تشریفات پذیرایی",
    "آشنایی با ابزارهای پذیرایی",
    "چیدمان میز صبحانه، ناهار، عصرانه و شام",
    "آشنایی با انواع سرویس‌های پذیرایی",
    "آشنایی با انواع میز جلسه و چیدمان",
    "پذیرایی در جلسه و چیدمان غذا، نوشیدنی، میوه، کیک و شیرینی",
    "پذیرایی با نوشیدنی‌های گرم و سرد",
    "پذیرایی در انواع مهمانی، رویداد و گردهمایی",
    "تزیین دستمال سفره",
    "روش عملی سرو چای",
  ];

  const media = {
    portrait: "/media/page_03.jpg",
    gallery: ["/media/page_06.jpg", "/media/page_07.jpg", "/media/page_08.jpg", "/media/page_09.jpg", "/media/page_10.jpg"].filter(Boolean),
  };

  return (
    <div className="relative">
      {/* Top Nav */}
      <div className="sticky top-0 z-30 border-b border-slate-900/10 bg-white/50 backdrop-blur">
        <Container className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 overflow-hidden rounded-xl bg-white shadow-luxe2 ring-1 ring-slate-900/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="لوگو" className="h-full w-full" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold text-slate-900">احسان دیدگر</div>
              <div className="text-xs text-slate-600">مدیر تشریفات و مدرس تشریفات پذیرایی</div>
            </div>
          </div>
          <div className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
            <a className="hover:text-slate-900" href="#about">درباره</a>
            <a className="hover:text-slate-900" href="#courses">دوره‌ها</a>
            <a className="hover:text-slate-900" href="#gallery">گالری</a>
            <a className="hover:text-slate-900" href="#contact">تماس</a>
          </div>
          <div className="flex items-center gap-2">
            <a href="#contact">
              <Button className="shine">رزرو جلسه مشاوره</Button>
            </a>
          </div>
        </Container>
      </div>

      {/* Hero */}
      <Container className="relative py-12 sm:py-16">
        <motion.div initial="hidden" animate="show" variants={stagger} className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <motion.div variants={fadeUp} className="lg:col-span-7">
            <Badge>
              <Star className="h-4 w-4 text-slate-900" />
              آموزش تشریفات پذیرایی برای سازمان‌ها، رویدادها و مهمانی‌های سطح بالا
            </Badge>
            <h1 className="mt-4 text-4xl font-black leading-[1.15] tracking-tight text-slate-900 sm:text-5xl">
              تشریفات، وقتی واقعاً <span className="bg-gradient-to-l from-sky-400 via-violet-400 to-rose-300 bg-clip-text text-transparent">لاکچری</span> می‌شود که «جزئیات» جدی گرفته شوند.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-700">
              اینجا دقیقاً همان‌جاست: آموزش استاندارد، اجرای حرفه‌ای، و یک زبان مشترک برای پذیرایی در سازمان‌های دولتی و خصوصی —
              تا هر جلسه و ضیافت، با شکوه و بی‌نقص برگزار شود.
            </p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#courses"><Button><BookOpen className="h-4 w-4" /> مشاهده سرفصل‌ها</Button></a>
              <a href="#contact"><Button variant="ghost"><CalendarDays className="h-4 w-4" /> ثبت درخواست آموزش</Button></a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 grid gap-3 sm:grid-cols-3">
              <Stat value="۱۰۰٪" label="تمرکز بر اجرا و استاندارد" />
              <Stat value="VIP" label="مناسب مدیران و تیم‌ها" />
              <Stat value="لوکس" label="سبک بصری و تجربه عالی" />
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp} className="lg:col-span-5">
            <Card className="relative overflow-hidden p-3">
              <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-sky-300/40 blur-3xl" />
              <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-rose-300/40 blur-3xl" />
              <div className="relative overflow-hidden rounded-xl3">
                <Image
                  src={media.portrait}
                  alt="احسان دیدگر"
                  width={900}
                  height={900}
                  priority
                  className="h-[420px] w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 grid gap-3 p-3 sm:grid-cols-2">
                <Card className="p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Award className="h-4 w-4" />
                    آموزش سازمانی
                  </div>
                  <div className="mt-1 text-sm leading-7 text-slate-600">استانداردسازی پذیرایی در جلسات، نشست‌ها و ضیافت‌ها</div>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Users className="h-4 w-4" />
                    آموزش تیم خدمات
                  </div>
                  <div className="mt-1 text-sm leading-7 text-slate-600">تقویت رفتار حرفه‌ای، نظم، و مهارت‌های اجرایی</div>
                </Card>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </Container>

      {/* About */}
      <section id="about" className="py-14">
        <Container>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={stagger} className="grid gap-6 lg:grid-cols-12">
            <motion.div variants={fadeUp} className="lg:col-span-5">
              <h2 className="text-2xl font-black tracking-tight text-slate-900">درباره من</h2>
              <p className="mt-3 text-sm leading-8 text-slate-700">
                در سال‌های گذشته، نیاز به تشریفات پذیرایی در سازمان‌های دولتی و خصوصی به یک دغدغه جدی تبدیل شده است.
                هدف من این است که پذیرایی را از «کار سلیقه‌ای» به «سیستم استاندارد و آموزش‌پذیر» تبدیل کنم؛ تا هر سازمان، در برخورد با مهمان‌های ویژه
                (علمی، سیاسی، فرهنگی، هنری یا دیپلماتیک) با اطمینان و افتخار عمل کند.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Badge><Sparkles className="h-4 w-4" /> استاندارد، اجرای دقیق، جزئیات</Badge>
                <Badge><Sparkles className="h-4 w-4" /> آموزش ویژه مدیران و تیم خدمات</Badge>
                <Badge><Sparkles className="h-4 w-4" /> مناسب رویدادهای VIP</Badge>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <Feature
                  title="تشریفات سازمانی"
                  desc="از چیدمان میز جلسه تا نحوه پذیرایی، همه‌چیز به زبان ساده اما حرفه‌ای و قابل اجرا."
                />
                <Feature
                  title="آداب معاشرت حرفه‌ای"
                  desc="رفتار، آراستگی، ارتباط مؤثر و رعایت پروتکل‌ها برای ساختن تصویر سازمانی قدرتمند."
                />
                <Feature
                  title="پذیرایی لوکس و استاندارد"
                  desc="از نوشیدنی گرم و سرد تا میوه، کیک و شیرینی—با چیدمان درست و سرو صحیح."
                />
                <Feature
                  title="آموزش عملی"
                  desc="تمرکز بر سناریوهای واقعی: جلسه، ضیافت، رویداد و گردهمایی—با تمرین اجرایی."
                />
              </div>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Courses */}
      <section id="courses" className="py-14">
        <Container>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900">سرفصل دوره «تشریفات پذیرایی در سازمان‌ها»</h2>
              <p className="mt-2 text-sm leading-8 text-slate-700">
                یک مسیر کامل از مفاهیم تا اجرا—برای اینکه تیم شما یک‌دست، حرفه‌ای و قابل اعتماد عمل کند.
              </p>
            </div>
            <a href="#contact"><Button variant="ghost"><Mail className="h-4 w-4" /> دریافت برنامه و قیمت</Button></a>
          </div>

          <Card className="mt-6 p-6">
            <div className="grid gap-4 md:grid-cols-2">
              {syllabus.map((t) => (
                <CourseItem key={t} text={t} />
              ))}
            </div>
          </Card>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Card className="p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <CalendarDays className="h-4 w-4" /> مدل برگزاری
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                حضوری / سازمانی / ویژه تیم‌های خدمات—با قابلیت طراحی اختصاصی بر اساس نیاز مجموعه.
              </p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Users className="h-4 w-4" /> مخاطبان
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                مدیران، مسئولان اجرایی، واحد تشریفات، و تیم خدمات پذیرایی در سازمان‌ها و شرکت‌ها.
              </p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Award className="h-4 w-4" /> خروجی
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                چک‌لیست اجرایی، استاندارد چیدمان، نحوه سرو، و رفتار حرفه‌ای—قابل اجرا از همان روز اول.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-14">
        <Container>
          <h2 className="text-2xl font-black tracking-tight text-slate-900">گالری نمونه‌ها</h2>
          <p className="mt-2 text-sm leading-8 text-slate-700">
            چند تصویر از فضای پذیرایی و چیدمان—برای الهام و نشان‌دادن استانداردهای مورد انتظار.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {media.gallery.map((src, idx) => (
              <Card key={src} className="overflow-hidden p-3">
                <div className="relative overflow-hidden rounded-xl3">
                  <Image
                    src={src}
                    alt={`گالری ${idx + 1}`}
                    width={900}
                    height={700}
                    className="h-[220px] w-full object-cover transition duration-500 hover:scale-[1.03]"
                  />
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <Card className="p-7 lg:col-span-7">
              <h2 className="text-2xl font-black tracking-tight text-slate-900">رزرو و هماهنگی</h2>
              <p className="mt-2 text-sm leading-8 text-slate-700">
                برای دریافت مشاوره، برنامه دوره، و هماهنگی آموزش سازمانی، از راه‌های زیر اقدام کنید.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Card className="p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Phone className="h-4 w-4" /> تلفن
                  </div>
                  <div className="mt-2 text-sm text-slate-700" dir="ltr">{contact.phone}</div>
                  <div className="mt-3 flex gap-2">
                    <a href={`tel:${contact.phone}`}><Button className="w-full">تماس</Button></a>
                  </div>
                </Card>

                <Card className="p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Mail className="h-4 w-4" /> ایمیل
                  </div>
                  <div className="mt-2 text-sm text-slate-700" dir="ltr">{contact.email}</div>
                  <div className="mt-3">
                    <a href={`mailto:${contact.email}?subject=${encodeURIComponent("درخواست آموزش تشریفات")}`}>
                      <Button className="w-full">ارسال ایمیل</Button>
                    </a>
                  </div>
                </Card>
              </div>

              <div className="mt-4">
                <Card className="p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <MapPin className="h-4 w-4" /> شهر
                  </div>
                  <div className="mt-2 text-sm text-slate-700">{contact.city}</div>
                </Card>
              </div>

              <div className="mt-6 rounded-xl3 border border-slate-900/10 bg-white/60 p-5 text-sm leading-8 text-slate-700">
                <span className="font-bold text-slate-900">نکته:</span> برای لاکچری شدن یک پذیرایی، لزوماً هزینه مهم نیست؛
                «پروتکل + نظم + جزئیات» است که کیفیت را می‌سازد.
              </div>
            </Card>

            <Card className="p-7 lg:col-span-5">
              <h3 className="text-lg font-black text-slate-900">چرا این سایت «لاکچری» است؟</h3>
              <p className="mt-2 text-sm leading-8 text-slate-700">
                چون تجربه کاربری (UX) با سرعت، سادگی، و جزئیات بصری دقیق طراحی شده:
                تایپوگرافی فارسی تمیز، رنگ‌های روشن و شاد، و اجزای شیشه‌ای (Glass) برای حس لوکس.
              </p>

              <div className="mt-5 grid gap-3">
                {[
                  { icon: <Sparkles className="h-4 w-4" />, t: "کاملاً ریسپانسیو و سریع (Next.js + Tailwind)" },
                  { icon: <Sparkles className="h-4 w-4" />, t: "سئو و متادیتا آماده برای لانچ" },
                  { icon: <Sparkles className="h-4 w-4" />, t: "گالری تصویری + بخش دوره‌ها + CTA حرفه‌ای" },
                  { icon: <Sparkles className="h-4 w-4" />, t: "سازگار با دیپلوی در Vercel" },
                ].map((x) => (
                  <div key={x.t} className="flex items-start gap-2 rounded-xl3 border border-slate-900/10 bg-white/55 p-3 text-sm text-slate-700">
                    <span className="mt-0.5 text-slate-900">{x.icon}</span>
                    <span className="leading-7">{x.t}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="mt-10 pb-6 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} احسان دیدگر — تمامی حقوق محفوظ است.
          </div>
        </Container>
      </section>
    </div>
  );
}
