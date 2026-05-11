import { Link } from 'react-router-dom'

export function NotFoundPage() {
    return (
        <main className="wrap py-20 sm:py-28">
            <section className="max-w-2xl rounded-[28px] border border-line bg-surface p-8 sm:p-12 shadow-md">
                <p className="eyebrow-tag">Page not found</p>
                <h1 className="mt-4 text-h1 font-semibold tracking-tight text-ink">
                    The page you asked for does not exist.
                </h1>
                <p className="mt-4 text-[17px] leading-7 text-ink-muted text-pretty">
                    The link may be broken, moved, or typed incorrectly. You can go back to the home page or
                    browse test results instead.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                        to="/"
                        className="inline-flex h-11 items-center justify-center rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                    >
                        Go home
                    </Link>
                    <Link
                        to="/results"
                        className="inline-flex h-11 items-center justify-center rounded-sm border border-ink px-5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-white"
                    >
                        Browse results
                    </Link>
                </div>
            </section>
        </main>
    )
}
