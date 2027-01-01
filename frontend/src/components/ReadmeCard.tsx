const ReadmeCard = () => {
    return(
    <dialog className="static mx-auto my-6 max-h-[calc(100dvh-32px)] w-[min(620px,100vw-32px)] rounded-[10px] bg-white px-5 pt-5.5 pb-4.5 text-ink shadow-dialog backdrop:bg-ink/45 md:px-8 md:pt-7 md:pb-6" aria-label="README card for timetable-api" open>
      <h2 className="text-xl/[1.2]">README card for <span className="font-git">timetable-api</span></h2>
      <p className="mt-1.5 text-pretty text-soft">Paste this at the top of the README. The cat follows CI on <span className="font-git">main</span>.</p>
      <div className="mt-5.5 grid gap-3.5 md:grid-cols-2 md:gap-5">
        <figure>
          <div className="knit relative flex min-h-[86px] items-center overflow-hidden rounded-md border border-line bg-white pr-3 leading-tight after:absolute after:inset-x-0 after:bottom-0">
            <div className="cat flex-none pb-[11px] [--s:1] [--x:-2px]">
              <img className="cat-img" src="/images/cat-muri-asleep.png" alt="" />
            </div>
            <p className="min-w-0 wrap-anywhere"><strong className="block"><span className="cat-name">Muri</span> is asleep</strong>CI passes on <span className="font-git">main</span></p>
          </div>
          <figcaption className="mt-1.5 text-soft">While <span className="font-git">main</span> is green</figcaption>
        </figure>
        <figure>
          <div className="knit relative flex min-h-[86px] items-center overflow-hidden rounded-md border border-sick bg-sick pr-3 leading-tight after:absolute after:inset-x-0 after:bottom-0">
            <div className="cat flex-none pb-[11px] [--s:1] [--x:-2px]">
              <img className="cat-img" src="/images/cat-muri-sick.png" alt="" />
            </div>
            <p className="min-w-0 wrap-anywhere"><strong className="block"><span className="cat-name">Muri</span> is sick</strong>CI failed on <span className="font-git">main</span></p>
          </div>
          <figcaption className="mt-1.5 text-soft">When it breaks</figcaption>
        </figure>
      </div>
      <pre className="mt-5.5 rounded-md bg-quiet px-3.5 py-3 font-mono text-sm/normal font-normal whitespace-pre-wrap wrap-anywhere">[![Muri, the cat of timetable-api](https://scat.example/card/timetable-team/timetable-api.svg)](https://scat.example/card/timetable-team/timetable-api)</pre>
      <div className="mt-5 flex gap-5">
        <button type="button" className="btn">Copy Markdown</button>
        <button type="button" className="text-btn">Close</button>
      </div>
      <p className="mt-3.5 max-w-[62ch] text-[16px] text-soft">Anyone can see the card, so it never shows reviews, names or other branches.</p>
    </dialog>
    )
}

export default ReadmeCard