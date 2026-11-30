# reCAPTCHA v3 Demo Website

বাংলা ভাষার একটি ছোট Google reCAPTCHA v3 ডেমো। এটি পেজ ভিজিট ও ফর্ম সাবমিট—দুই ক্ষেত্রেই reCAPTCHA token সার্ভার-সাইডে যাচাই করে।

## Deploy (GitHub + Netlify)

1. এই ফোল্ডারের **ভেতরের সব ফাইল ও `netlify` ফোল্ডার** GitHub repository-তে upload করুন। ZIP ফাইলটিকে repository-তে একা upload করবেন না।
2. Netlify-তে **Add new site → Import an existing project** নির্বাচন করে GitHub repository connect করুন।
3. Build settings: Publish directory `.`; Functions directory `netlify/functions` (এগুলো `netlify.toml`-এও সেট করা আছে)। Build command ফাঁকা রাখুন।
4. Netlify site-এর **Site configuration → Environment variables**-এ `RECAPTCHA_SECRET_KEY` নামে Google reCAPTCHA v3-এর **Secret key** যোগ করুন। Secret key কখনো HTML, GitHub বা public chat-এ দেবেন না।
5. Deploy করুন। Site deploy হওয়ার পর পেজ খুলে verification status এবং ফর্ম submit পরীক্ষা করুন।

## reCAPTCHA keys

- Site key browser-এ ব্যবহৃত হয় এবং `index.html`-এ রাখা আছে।
- Secret key শুধু Netlify environment variable `RECAPTCHA_SECRET_KEY`-এ রাখতে হবে।
- Google reCAPTCHA admin console-এ Site key-এর জন্য আপনার deploy করা domain অনুমোদিত থাকতে হবে। Netlify-র `*.netlify.app` domain এবং custom domain—যেটি ব্যবহার করবেন সেটি key configuration-এ যোগ করুন।

ঐচ্ছিক: Netlify environment variable `RECAPTCHA_MIN_SCORE` দিয়ে threshold বদলাতে পারেন; ডিফল্ট `0.5`।

## Demo limitation

এই ফর্ম শুধু reCAPTCHA যাচাই করে। নাম, ইমেইল বা বার্তা কোনো ইমেইল/ডেটাবেসে পাঠায় বা সংরক্ষণ করে না।
