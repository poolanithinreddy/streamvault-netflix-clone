export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-vault-bg px-6 py-10 text-sm text-vault-muted md:px-12">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-display text-3xl text-white">StreamVault</p>
          <p className="mt-2 max-w-sm">A portfolio streaming showcase powered by TMDB metadata and Supabase.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {['Audio', 'Help Center', 'Jobs', 'Terms', 'Privacy', 'Contact', 'Media', 'Legal'].map((link) => (
            <a className="hover:text-white" href="#" key={link}>{link}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
