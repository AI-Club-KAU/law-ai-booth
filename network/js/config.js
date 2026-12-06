/* =========================================================
   إعدادات شاشة الحضور — كل التعديلات المطلوبة للربط هنا
   ========================================================= */
/* ====== الصقي هنا رابط نشر Apps Script حق التصويت (ينتهي بـ /exec) ======
   نفس الرابط اللي في SCRIPT_URL داخل display.html.
   - الباركود يودّي لصفحة التصويت (اسم + نعم/لا)
   - الأسماء تنسحب من نفس الشيت (?api=names)
   اتركوه فاضي '' عشان تشتغل الشاشة بأسماء تجريبية. */
const VOTE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw1aPnp3sEuvte2ungX4ckAWzgKF2a-PlBS7GV24LUhq7AGPzWUM_gPXwFPtPh355j3/exec';

window.BOOTH_CONFIG = {
  // الباركود يودّي لصفحة التصويت: على GitHub صفحة vote اللي جنبها،
  // ولو الشاشة مفتوحة من الجهاز يودّي لصفحة Apps Script الاحتياطية
  registrationUrl: /github\.io$/i.test(location.hostname)
    ? new URL('../vote/', location.href).href
    : (VOTE_SCRIPT_URL || 'https://example.com/vote'),

  // مصدر الأسماء: نفس سكربت التصويت
  dataUrl: VOTE_SCRIPT_URL ? VOTE_SCRIPT_URL + '?api=names' : '',

  // كل كم ثانية تسأل الشاشة عن أسماء جديدة (لما يكون فيه dataUrl)
  pollSeconds: 5,

  // كم ثانية يبقى كل اسم جديد في النص قبل اللي بعده
  welcomeSeconds: 6,

  // لو تجمّع أكثر من ٣ أسماء بالطابور (ناس سجّلوا بنفس الوقت) نسرّع لهالمدة لكل اسم
  busyWelcomeSeconds: 3.5,

  // لما تضغطون على اسم قديم في الشبكة يرجع للنص هالمدة (لحظة تصوير)
  spotlightSeconds: 10,

  // وضع التجربة: أسماء وهمية لين يتم الربط
  demo: {
    enabled: true,
    initialCount: 150, // عدد الأسماء عند التشغيل (جرّبوا ?demo=250 في الرابط)
    everySeconds: 7   // كل كم ثانية يسجّل اسم وهمي جديد
  },

  // ترجع الشبكة لـ «عرض الكل» تلقائيًا إذا ما أحد لمسها هالمدة
  idleResetSeconds: 20,

  // كلمات ما تنعرض على الشاشة لو أحد كتبها في الاسم
  blockedWords: []
};
