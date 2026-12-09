import './spinner.css'

const CENTER = 100

// Builds an SVG arc path around the center, trailing counter-clockwise
// (i.e. behind a clockwise-spinning spanner).
function arc(radius, startDeg, lengthDeg) {
    const point = (deg) => {
        const rad = (deg * Math.PI) / 180
        const x = CENTER + radius * Math.cos(rad)
        const y = CENTER + radius * Math.sin(rad)
        return `${x.toFixed(2)} ${y.toFixed(2)}`
    }
    return `M ${point(startDeg)} A ${radius} ${radius} 0 0 0 ${point(startDeg - lengthDeg)}`
}

// Wind lines: radius, where they start (-90 = 12 o'clock), and how long they are
const STREAKS = [
    { r: 58, start: -122, length: 46 },
    { r: 72, start: -112, length: 66 },
    { r: 86, start: -104, length: 40 },
]

function Spinner({ size = 96 }) {
    return (
        <svg
            className="spanner-loader"
            width={size}
            height={size}
            viewBox="0 0 200 200"
            role="status"
            aria-label="Loading"
        >
            <defs>
                {/* cuts the open-end jaws out of the two heads */}
                <mask id="spanner-jaws">
                    <rect width="200" height="200" fill="white" />
                    <rect x="89" y="20" width="22" height="26" rx="3" fill="black" />
                    <rect x="93" y="150" width="14" height="22" rx="3" fill="black" />
                </mask>
            </defs>

            <g className="spanner-spin">
                <g className="spanner-streaks">
                    {[0, 180].map((angle) => (
                        <g key={angle} transform={`rotate(${angle} ${CENTER} ${CENTER})`}>
                            {STREAKS.map((s) => (
                                <path key={s.r} d={arc(s.r, s.start, s.length)} />
                            ))}
                        </g>
                    ))}
                </g>

                <g className="spanner-body">
                    <rect x="92" y="70" width="16" height="70" />
                    <g mask="url(#spanner-jaws)">
                        <circle cx="100" cy="52" r="24" />
                        <circle cx="100" cy="148" r="20" />
                    </g>
                </g>
            </g>
        </svg>
    )
}

export default Spinner
