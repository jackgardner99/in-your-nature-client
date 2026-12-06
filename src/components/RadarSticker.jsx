// RADAR Reading banner for the top of the Kids & Teens page (from Kadi's kids-teens-sticker
// snippet; styles are scoped to .iyn-radar-sticker in index.css). It's a plain link, not a
// router Link, because /radar-reading/ is a standalone page outside the React app.
function RadarSticker() {
  return (
    <div className="iyn-radar-sticker">
      <a
        href="/radar-reading/"
        aria-label="Is your child struggling with reading? See how RADAR Reading helps"
      >
        <span className="badge">New</span>
        <img src="/radar-reading/img/book1-cover.jpg" alt="RADAR Reading Book 1 cover" />
        <span className="txt">
          <span className="q">Is your child struggling with reading?</span>
          <span className="s">Let them move. Watch them read. RADAR Reading by Ms. Kadi.</span>
          <span className="go">See how it works &rarr;</span>
        </span>
      </a>
    </div>
  )
}

export default RadarSticker
