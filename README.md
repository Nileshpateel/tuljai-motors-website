# Tuljai Motors — Marathi Website (ShivShambhu Technologies)

## बदल कुठे करायचे
- `js/config.js` — फोन, WhatsApp (`919XXXXXXXXX` स्वरूप), पत्ता, Maps URL, वेळ, मालकाचे नाव, एजन्सी URL, demo सेटिंग्ज.
- `js/services.js` — सेवा व कागदपत्रांची यादी (जोडा/काढा/संपादित करा).
- `index.html` मधील JSON-LD मध्ये `REPLACE_WITH_...` बदला.
- फोटो: खरा फोटो `assets/images/owner.jpg` म्हणून ठेवा (नसल्यास placeholder दिसतो). `hero.jpg`, `logo.png` ऐच्छिक.

## GitHub Pages
1. GitHub वर नवीन repository → सर्व फाइल्स (`.nojekyll` सह) upload/push करा.
2. Settings → Pages → Branch `main`, folder `/ (root)` → Save.
3. `https://<user>.github.io/<repo>/` वर उघडा. सर्व paths relative आहेत.

## Demo expiry तपासणी
- `DEMO_START_TIME` रिकामे असल्यास टाइमर पहिल्या भेटीपासून localStorage मध्ये सुरू होतो.
- तपासणीसाठी `DEMO_START_TIME` ४९ तास आधीची ठेवा → overlay दिसेल.
- टाइमर पुन्हा सुरू करण्यासाठी URL ला `?demo_reset` जोडा.
- **इशारा:** हे client-side आहे, सहज टाळता येते; पेमेंट/सबस्क्रिप्शन नियंत्रण नाही. उत्पादनात सर्व्हर-साइड तपासणी वापरा आणि `DEMO_MODE=false` करा.

## मालकाकडून गोळा करायचे
फोन, WhatsApp नंबर, पूर्ण पत्ता, वेळ, Google Maps लिंक, मालकाचे नाव/अनुभव/फोटो, प्रत्यक्ष उपलब्ध सेवांची यादी, सोशल मीडिया लिंक, खरे अभिप्राय (परवानगीसह), लोगो.
