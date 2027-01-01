const NeutralRepos = () => {
    return(
        <section aria-labelledby="fine">
            <div className="mat -mx-2 -mt-2 px-2 pt-2 pb-1.5 md:-mx-4 md:-mt-3 md:px-4 md:pt-3 md:pb-2.5">
            <h2 id="fine" className="text-xl/11">Doing fine</h2>
            <ul className="mt-1">
                <li className="grid min-h-24 grid-cols-[112px_minmax(0,1fr)] content-center items-center gap-x-1 py-1.5 md:min-h-23 md:content-normal md:py-0 xl:grid-cols-[112px_minmax(0,1fr)_auto]">
                <div className="cat row-span-2 md:row-auto">
                    <img className="cat-img cat-row cat-row-asleep" src="/images/cat-triibu-asleep.png" alt="" />
                </div>
                <div className="self-end md:self-auto">
                    <button type="button" className="text-btn -my-2.5 min-h-0 py-2.5 text-left font-git font-semibold" aria-label="Show history for field-notes">field-notes</button>
                    <p className="leading-[1.3] text-soft"><span className="cat-name">Triibu</span> is dreaming</p>
                </div>
                <span className="col-start-2 self-start leading-[1.3] text-soft md:hidden xl:col-auto xl:block xl:self-center xl:leading-[1.45]"><span className="sr-only">Quiet </span>since yesterday</span>
                </li>
                <li className="grid min-h-24 grid-cols-[112px_minmax(0,1fr)] content-center items-center gap-x-1 py-1.5 md:min-h-23 md:content-normal md:py-0 xl:grid-cols-[112px_minmax(0,1fr)_auto]">
                <div className="cat row-span-2 md:row-auto">
                    <img className="cat-img cat-row cat-row-asleep" src="/images/cat-nublu-asleep.png" alt="" />
                </div>
                <div className="self-end md:self-auto">
                    <button type="button" className="text-btn -my-2.5 min-h-0 py-2.5 text-left font-git font-semibold" aria-label="Show history for design-tokens">design-tokens</button>
                    <p className="leading-[1.3] text-soft">Mari pushed to <span className="font-git">main</span></p>
                </div>
                <span className="col-start-2 self-start leading-[1.3] text-soft md:hidden xl:col-auto xl:block xl:self-center xl:leading-[1.45]">Just now</span>
                </li>
            </ul>
            </div>
            <div className="relative mt-5 inline-block">
            <button type="button" className="group btn btn-quiet" aria-expanded="false">
                Follow another repo
                <svg className="flex-none group-aria-expanded:rotate-180" viewBox="0 0 10 6" width="10" height="6" shapeRendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M0 0h2v2h2v2h2V2h2V0h2v2H8v2H6v2H4V4H2V2H0z" /></svg>
            </button>
            </div>
        </section>
    )
}

export default NeutralRepos