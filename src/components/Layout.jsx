export default function Layout(props) {

    const { children } = props;

    const header = (
        <header>
            <h1 className="text-gradient">The Brogram</h1>
            <p><strong>The 30 simple workouts program</strong></p>
        </header>
    )

    const footer = (
        <footer>
            <p>
                Built by <a target="_blank" href="">Seongsik</a><br />
                Styled by <a target="_blank" href="">FantaCSS</a>
            </p>
        </footer>
    )

    return (
        <>
            {header}
            {children}
            {footer}
        </>
    )
}