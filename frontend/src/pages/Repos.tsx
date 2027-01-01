const Repos = () => {
    return(
    <main className="wrap">
      <div className="grid items-center gap-x-10 gap-y-5 pt-5 md:grid-cols-[minmax(0,1fr)_300px] md:pt-9 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:gap-x-16">
        <h1 className="text-2xl md:text-3xl">Your repositories</h1>
        <div className="relative">
          <svg className="pointer-events-none absolute top-[13px] left-[13px] text-soft" viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4" /><path d="M10 10l3.5 3.5" /></svg>
          <input type="search" className="input pl-10" aria-label="Find a repo" placeholder="Find a repo" autoComplete="off" spellCheck="false" />
        </div>
      </div>

      <div className="grid items-start gap-10 pt-6 pb-12 md:pt-6.5 lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)] lg:gap-16">
        <section className="lg:pt-3.5" aria-labelledby="following">
          <h2 id="following" className="text-xl/11">Following <span className="ml-2 font-normal text-soft">3</span></h2>
          <ul className="mt-1">
            <li className="relative grid min-h-27 grid-cols-[116px_auto_1fr] items-start gap-x-4 pt-4.5 pb-2.5 md:grid-cols-[108px_minmax(0,1fr)_auto_auto] md:items-center md:py-0">
              <div className="cat row-span-2 -mb-1.5 md:row-auto md:mb-0">
                <img className="cat-img cat-row" src="/images/cat-muri-sick.png" alt="" />
              </div>
              <div className="col-span-2 flex flex-col items-start md:col-auto md:py-2 md:pl-4">
                <b className="font-git text-[18px] wrap-anywhere"><span className="block text-[16px]/[1.2] font-normal text-soft xl:inline xl:text-[18px]/[1.45]">timetable-team/</span>timetable-api</b>
                <button type="button" className="group -mt-1.5 -mb-2.5 -ml-2 inline-flex min-h-11 items-center gap-2 rounded-md px-2 hover:bg-quiet focus-visible:-outline-offset-3" aria-label="Muri. Rename the cat in timetable-api">
                  <span className="cat-name">Muri</span>
                  <svg className="flex-none text-soft group-hover:text-ink" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.8 2.8l2.4 2.4-7.6 7.6-3 .6.6-3z" /></svg>
                </button>
              </div>
              <button type="button" className="tip relative grid h-11 w-[54px] place-items-center max-md:-ml-1" data-tip="README card" aria-label="README card for timetable-api">
                <img className="pixelated" src="/images/readme-icon.png" width="46" height="26" alt="" />
              </button>
              <button type="button" className="text-btn justify-self-start text-soft hover:text-ink" aria-haspopup="dialog" aria-expanded="false" aria-label="Unfollow timetable-api">Unfollow</button>
            </li>

            {/* Unfollowing: a small question under the button. A cat without a name shows "Name the cat" in the default font. */}
            <li className="relative grid min-h-27 grid-cols-[116px_auto_1fr] items-start gap-x-4 pt-4.5 pb-2.5 md:grid-cols-[108px_minmax(0,1fr)_auto_auto] md:items-center md:py-0">
              <div className="cat row-span-2 -mb-1.5 md:row-auto md:mb-0">
                <img className="cat-img cat-row cat-row-asleep" src="/images/cat-nublu-asleep.png" alt="" />
              </div>
              <div className="col-span-2 flex flex-col items-start md:col-auto md:py-2 md:pl-4">
                <b className="font-git text-[18px] wrap-anywhere"><span className="block text-[16px]/[1.2] font-normal text-soft xl:inline xl:text-[18px]/[1.45]">liis-k/</span>field-notes</b>
                <button type="button" className="group -mt-1.5 -mb-2.5 -ml-2 inline-flex min-h-11 items-center gap-2 rounded-md px-2 hover:bg-quiet focus-visible:-outline-offset-3" aria-label="Name the cat in field-notes">
                  Name the cat
                  <svg className="flex-none text-soft group-hover:text-ink" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.8 2.8l2.4 2.4-7.6 7.6-3 .6.6-3z" /></svg>
                </button>
              </div>
              <button type="button" className="tip relative grid h-11 w-[54px] place-items-center max-md:-ml-1" data-tip="README card" aria-label="README card for field-notes">
                <img className="pixelated" src="/images/readme-icon.png" width="46" height="26" alt="" />
              </button>
              <button type="button" className="text-btn justify-self-start text-soft hover:text-ink" aria-haspopup="dialog" aria-expanded="true" aria-label="Unfollow field-notes">Unfollow</button>

              <div className="absolute top-[calc(50%+24px)] right-0 z-4 w-[min(292px,100%)] rounded-lg bg-white px-4 pt-3.5 pb-4 leading-[1.35] shadow-menu" role="dialog" aria-labelledby="ask-title" aria-describedby="ask-text">
                <p id="ask-title" className="text-[20px]/[1.2] font-[550] text-pine wrap-anywhere">Unfollow <span className="font-git">field-notes</span>?</p>
                <p id="ask-text" className="mt-1.5 text-soft">The cat moves out, and you won’t hear about this repo anymore.</p>
                <div className="mt-3.5 flex gap-2.5">
                  <button type="button" className="btn min-h-10 px-4 py-1.5">Unfollow</button>
                  <button type="button" className="btn btn-quiet min-h-10 px-4 py-1.5">Keep</button>
                </div>
              </div>
            </li>

            {/* Renaming: the name turns into a field in the same spot */}
            <li className="relative grid min-h-27 grid-cols-[116px_auto_1fr] items-start gap-x-4 pt-4.5 pb-2.5 md:grid-cols-[108px_minmax(0,1fr)_auto_auto] md:items-center md:py-0">
              <div className="cat row-span-2 -mb-1.5 md:row-auto md:mb-0">
                <img className="cat-img cat-row" src="/images/cat-tom-awake.png" alt="" />
              </div>
              <div className="col-span-2 flex flex-col items-start md:col-auto md:py-2 md:pl-4">
                <b className="font-git text-[18px] wrap-anywhere"><span className="block text-[16px]/[1.2] font-normal text-soft xl:inline xl:text-[18px]/[1.45]">timetable-team/</span>infra</b>
                <input className="cat-name rename -mt-1.5 -mb-2.5 -ml-2 min-h-11 max-w-55 min-w-15 px-2 field-sizing-content outline-none" maxLength={12} defaultValue="Tom" aria-label="Name of the cat in infra" placeholder="Name the cat" autoComplete="off" spellCheck="false" />
              </div>
              <button type="button" className="tip relative grid h-11 w-[54px] place-items-center max-md:-ml-1" data-tip="README card" aria-label="README card for infra">
                <img className="pixelated" src="/images/readme-icon.png" width="46" height="26" alt="" />
              </button>
              <button type="button" className="text-btn justify-self-start text-soft hover:text-ink" aria-haspopup="dialog" aria-expanded="false" aria-label="Unfollow infra">Unfollow</button>
            </li>
          </ul>
          <p className="mt-6 max-w-[62ch] text-soft">Everyone who follows a repo sees the same cat name.</p>
        </section>

        <section className="mat -mx-2 px-4 pt-2.5 pb-4 md:mx-0 md:px-6 md:pt-3.5 md:pb-5" aria-labelledby="not-following">
          <h2 id="not-following" className="text-xl/11">Not following <span className="ml-2 font-normal text-soft">3</span></h2>
          <h3 className="mt-3.5 font-git text-[16px]/[1.45] font-normal text-soft">timetable-team</h3>
          <ul>
            <li className="flex min-h-13 items-center justify-between gap-4 py-1">
              <b className="font-git text-[18px] wrap-anywhere">stop-scraper</b>
              <button type="button" className="btn" aria-label="Follow stop-scraper"><svg className="flex-none" viewBox="0 0 10 10" width="10" height="10" shapeRendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M4 0h2v4h4v2H6v4H4V6H0V4h4z" /></svg> Follow</button>
            </li>
            <li className="flex min-h-13 items-center justify-between gap-4 py-1">
              <b className="font-git text-[18px] wrap-anywhere">brand-assets</b>
              <button type="button" className="btn" aria-label="Follow brand-assets"><svg className="flex-none" viewBox="0 0 10 10" width="10" height="10" shapeRendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M4 0h2v4h4v2H6v4H4V6H0V4h4z" /></svg> Follow</button>
            </li>
          </ul>
          <h3 className="mt-3.5 font-git text-[16px]/[1.45] font-normal text-soft">liis-k</h3>
          <ul>
            <li className="flex min-h-13 items-center justify-between gap-4 py-1">
              <b className="font-git text-[18px] wrap-anywhere">bus-map</b>
              <button type="button" className="btn" aria-label="Follow bus-map"><svg className="flex-none" viewBox="0 0 10 10" width="10" height="10" shapeRendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M4 0h2v4h4v2H6v4H4V6H0V4h4z" /></svg> Follow</button>
            </li>
          </ul>
          <p className="mt-6 max-w-[62ch] text-soft">Missing a repo? SCat’s GitHub App isn’t installed there yet. <a href="https://github.com/">Add it on GitHub</a></p>
        </section>
      </div>
    </main>
    )
}

export default Repos