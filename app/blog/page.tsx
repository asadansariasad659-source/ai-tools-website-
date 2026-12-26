"use client"
export default function Blog() {
  const posts = [
    { title: "Top 10 Free AI Tools Worldwide - 2026", desc: "Background Remover, Resume Maker, QR Generator - All Free, No Signup.", link: "/tools/background-remover", tag: "AI Tools" },
    { title: "How To Make Professional CV Free - Resume Maker Pro", desc: "Make 1 Page Perfect CV - With Photo, Skills, Experience - Download FREE.", link: "/tools/resume-maker", tag: "Resume" },
    { title: "How To Remove Background From Photo In 1 Click", desc: "Remove background from any photo and add a new background - Looks 100% original.", link: "/tools/background-remover", tag: "Photo" },
    { title: "Best Instagram Captions - How To Write Viral Captions", desc: "Funny, Emotional, Motivational captions - 10 captions in 1 click.", link: "/tools/caption-generator", tag: "Instagram" },
    { title: "How To Make QR Code For WiFi, WhatsApp & Shop Free", desc: "WiFi QR - Scan & Connect, WhatsApp QR - Scan & Chat - All Free.", link: "/tools/qr-code-generator", tag: "QR Code" },
    { title: "YouTube Title Ideas That Go Viral - CTR 90%+", desc: "Viral, How-To, List Titles - With CTR Score.", link: "/tools/youtube-title-generator", tag: "YouTube" },
  ]
  return (<div className="min-h-screen bg-gray-50 pb-20"><div className="bg-black text-white px-4 py-8 text-center"><h1 className="text-2xl font-black">Blog - AI Tools Guide</h1><p className="text-xs opacity-70 mt-1">Learn How To Use Every Tool The Right Way</p></div><div className="max-w-3xl mx-auto p-4 space-y-4">{posts.map((p, i) => <a key={i} href={p.link} className="block bg-white rounded-2xl shadow p-5"><span className="text-[11px] font-black bg-purple-100 text-purple-700 px-2 py-1 rounded-full">{p.tag}</span><h2 className="font-black text-black mt-2">{p.title}</h2><p className="text-sm text-gray-600 mt-1">{p.desc}</p><p className="text-xs font-bold text-black mt-2">Read + Try Tool →</p></a>)}</div></div>)
}
