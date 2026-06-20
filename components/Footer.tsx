export default function FestivalFooter() {
  return (
    <footer className="w-full bg-neutral-950 text-white font-sans border-t border-white/5 relative overflow-hidden">
      {/* Arka Plan Hafif Işık Efekti */}
      <div className="absolute bottom-0 right-0 w-100 h-100 bg-yellow-500/5 blur-[150px] rounded-full pointer-events-none" />
      
      {/* ANA İÇERİK ALANI */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-neutral-800">
          
          {/* 1. KOLON: LOGO & MİSYON (4 Kutu Genişlik) */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h3 className="text-2xl font-black tracking-[0.3em] text-transparent bg-clip-text bg-linear-to-r from-white to-neutral-400">
              KABİLE
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              Müziğin ritmini, dijital sanatın büyüleyici dünyasını ve mistik hikayeleri tek bir çatı altında toplayan multidisipliner bir festival deneyimi. Kabileye katıl, vizyonu paylaş.
            </p>
            {/* Sosyal Medya İkonları */}
            <div className="flex items-center gap-4 mt-2">
              {["instagram", "spotify", "youtube", "soundcloud"].map((social) => (
                <a 
                  key={social} 
                  href={`#${social}`} 
                  className="w-8 h-8 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-[10px] font-mono font-bold tracking-tighter uppercase text-neutral-400 hover:text-yellow-400 hover:border-yellow-400/30 transition-all duration-300"
                >
                  {social.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>

          {/* 2. KOLON: KEŞFET (2 Kutu Genişlik) */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="text-[10px] font-bold tracking-[0.2em] text-yellow-400 uppercase mb-1">
              KEŞFET
            </span>
            <ul className="flex flex-col gap-2 text.xs text-neutral-400 font-medium">
              <li><a href="#lineup" className="hover:text-white transition-colors">LINEUP</a></li>
              <li><a href="#stages" className="hover:text-white transition-colors">SAHNELER</a></li>
              <li><a href="#tickets" className="hover:text-white transition-colors">BİLETLER</a></li>
              <li><a href="#timeline" className="hover:text-white transition-colors">KRONOLOJİ</a></li>
            </ul>
          </div>

          {/* 3. KOLON: DENEYİM (2 Kutu Genişlik) */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="text-[10px] font-bold tracking-[0.2em] text-yellow-400 uppercase mb-1">
              DENEYİM
            </span>
            <ul className="flex flex-col gap-2 text-xs text-neutral-400 font-medium">
              <li><a href="#obsidian" className="hover:text-white transition-colors">OBSIDIAN 3D</a></li>
              <li><a href="#gastronomy" className="hover:text-white transition-colors">GASTRONOMİ</a></li>
              <li><a href="#art-zone" className="hover:text-white transition-colors">SANAT ALANI</a></li>
              <li><a href="#camping" className="hover:text-white transition-colors">KAMP & ALAN</a></li>
            </ul>
          </div>

          {/* 4. KOLON: BÜLTEN ABONELİĞİ (4 Kutu Genişlik) */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-[10px] font-bold tracking-[0.2em] text-yellow-400 uppercase mb-1">
              KABİLE BÜLTENİ
            </span>
            <p className="text-xs text-neutral-400 leading-relaxed mb-1">
              Sürpriz sanatçılardan, erken dönem biletlerinden ve özel dijital sergilerden ilk sen haberdar ol.
            </p>
            <form className="flex w-full h-11 bg-neutral-900 border border-white/5 rounded-xl overflow-hidden focus-within:border-yellow-400/40 transition-colors">
              <input 
                type="email" 
                placeholder="E-posta adresini bırak..." 
                className="w-full h-full bg-transparent px-4 text-xs text-white outline-hidden placeholder:text-neutral-600"
              />
              <button 
                type="submit" 
                className="h-full px-5 bg-yellow-400 text-black text-xs font-black tracking-wider uppercase hover:bg-yellow-300 transition-colors cursor-pointer shrink-0"
              >
                KATIL
              </button>
            </form>
          </div>

        </div>

        {/* ALT BİLGİ & TELİF ALANI */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-medium tracking-wider text-neutral-500">
          <p className="uppercase">
            © 2026 KABİLE ART & MUSIC FESTIVAL. ALL RIGHTS RESERVED.
          </p>
          
          {/* Kurumsal Linkler */}
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-neutral-300 transition-colors uppercase">GİZLİLİK SÖZLEŞMESİ</a>
            <a href="#terms" className="hover:text-neutral-300 transition-colors uppercase">KULLANIM KOŞULLARI</a>
            <a href="#kvkk" className="hover:text-neutral-300 transition-colors uppercase">KVKK</a>
          </div>
        </div>

      </div>
    </footer>
  );
}