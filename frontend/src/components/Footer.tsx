const Footer = () => {
    return(
    <footer className="mt-6 overflow-clip">
        <div className="wrap relative h-26 md:h-39">
        <picture>
            <source media="(min-width: 701px)" srcSet="/images/footer-yarn.png" />
            <img className="pixelated absolute bottom-0 -left-4 w-70 max-w-none md:left-[-393px] md:w-[722px]" src="/images/footer-yarn-small.png" alt="" />
        </picture>
        <button type="button" className="absolute bottom-0 left-[212px] size-13 rounded-full md:left-[277.5px]" aria-label="Roll the yarn ball"></button>
        <button type="button" className="absolute right-0 -bottom-px h-[75px] w-[87px] rounded-md max-[359px]:hidden md:h-28 md:w-[130px]" aria-label="Pet the cat">
            <span className="cat absolute bottom-0 -left-5 md:-left-7.5 md:[--s:3]">
            <img className="cat-img" src="/images/cat-footer-awake.png" alt="" />
            </span>
        </button>
        </div>
        <div className="knit-top bg-quiet text-soft">
        <div className="wrap flex min-h-15 flex-wrap items-center gap-x-5 gap-y-2 py-2">
            <p>Made in Estonia by <a className="inline-flex min-h-11 items-center" href="https://github.com/karlmartinlokk">Karl-Martin Lokk</a></p>
            <a className="inline-flex min-h-11 items-center" href="https://github.com/karlmartinlokk/SCat">Source code</a>
            <button type="button" className="text-btn ml-auto">Pause animations</button>
        </div>
        </div>
    </footer>
    )
}

export default Footer