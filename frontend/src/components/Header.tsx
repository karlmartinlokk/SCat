import type { HeaderProps } from "../types"
import LogoutButton from "./LogoutButton"

const Header = ({ onLogout, onError }: HeaderProps) => {
    return(
        <header className="wrap flex min-h-14 items-center gap-4 whitespace-nowrap max-[359px]:gap-2.5 max-[359px]:text-[15px] md:min-h-16 md:gap-7">
            <a className="inline-flex min-h-11 items-center no-underline" href="#dashboard" aria-label="SCat, dashboard">
            <span className="font-name text-[34px]/none tracking-[0.02em]"><b className="text-[1.24em]/[0.8] font-normal">SC</b>at</span>
            </a>
            <nav className="flex gap-4 max-[359px]:gap-2.5 md:gap-5.5" aria-label="Main">
            <a className="inline-flex min-h-11 items-center text-soft no-underline hover:text-ink aria-[current=page]:yarn-line aria-[current=page]:font-semibold aria-[current=page]:text-ink" href="#dashboard" aria-current="page">Dashboard</a>
            <a className="inline-flex min-h-11 items-center text-soft no-underline hover:text-ink aria-[current=page]:yarn-line aria-[current=page]:font-semibold aria-[current=page]:text-ink" href="#repos">Repos</a>
            </nav>
            <button type="button" className="tag ml-auto max-md:hidden" aria-pressed="false">Pop out</button>
            <span className="relative top-px font-git text-soft max-md:hidden">liis-k</span>
            <LogoutButton onLogout={onLogout} onError={onError} />
        </header>
    )
}

export default Header