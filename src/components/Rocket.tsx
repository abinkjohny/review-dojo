type PartState = 'attached' | 'burning' | 'gone'

/** A stage burns while its own panel is active and is gone afterwards. */
function stageState(stage: number, activePanel: number): PartState {
  if (activePanel === stage) return 'burning'
  return activePanel > stage ? 'gone' : 'attached'
}

function Flame({ y, width, length }: { y: number; width: number; length: number }) {
  const left = 100 - width / 2
  const right = 100 + width / 2
  return (
    <path
      className="rocket-flame"
      d={`M${left} ${y} Q${left - 4} ${y + length * 0.4} 100 ${y + length} Q${right + 4} ${y + length * 0.4} ${right} ${y} Z`}
    />
  )
}

/**
 * Schematic PSLV-XL. Panel 0 is the pad, panels 1-4 are the four stages and
 * panel 5 is satellite separation. Upper stages are drawn first so that each
 * lower stage covers the nozzle above it until it separates.
 */
export function Rocket({ activePanel }: { activePanel: number }) {
  const fairingState: PartState = activePanel > 2 ? 'gone' : 'attached'
  const inOrbit = activePanel === 5

  return (
    <svg
      className="rocket"
      viewBox="0 0 200 700"
      data-panel-active={activePanel}
      aria-hidden="true"
    >
      <g className="rocket-stack">
        <g className="rocket-satellite" data-deployed={inOrbit}>
          <rect className="solar-panel solar-panel-left" x="38" y="92" width="44" height="22" />
          <rect className="solar-panel solar-panel-right" x="118" y="92" width="44" height="22" />
          <rect className="satellite-body" x="84" y="80" width="32" height="54" rx="2" />
        </g>

        <g className="rocket-part" data-state={stageState(4, activePanel)}>
          <Flame y={192} width={12} length={34} />
          <path className="nozzle" d="M88 178h8l3 15H85zM104 178h8l3 15h-14z" />
          <rect className="hull" x="80" y="134" width="40" height="46" />
          <rect className="band" x="80" y="134" width="40" height="5" />
        </g>

        <g className="rocket-part" data-state={stageState(3, activePanel)}>
          <Flame y={256} width={18} length={62} />
          <path className="nozzle" d="M92 236h16l6 21H86z" />
          <rect className="hull" x="78" y="180" width="44" height="58" />
          <rect className="band" x="78" y="180" width="44" height="6" />
        </g>

        <g className="rocket-part" data-state={stageState(2, activePanel)}>
          <Flame y={412} width={22} length={84} />
          <path className="nozzle" d="M90 388h20l7 25H83z" />
          <rect className="hull" x="76" y="238" width="48" height="152" />
          <rect className="band" x="76" y="238" width="48" height="8" />
          <rect className="band" x="76" y="330" width="48" height="4" />
        </g>

        <g className="rocket-part" data-state={stageState(1, activePanel)}>
          <Flame y={610} width={34} length={88} />
          <path className="nozzle" d="M88 594h24l7 18H81z" />
          <rect className="hull" x="76" y="390" width="48" height="206" />
          <rect className="band" x="76" y="390" width="48" height="10" />
          {[52, 80, 104, 132].map((x) => (
            <path
              key={x}
              className="strap-on"
              d={`M${x} 606V492q0-6 8-24q8 18 8 24v114z`}
            />
          ))}
        </g>

        <g className="rocket-part fairing-left" data-state={fairingState}>
          <path className="hull" d="M100 10C82 28 72 52 72 78v48l8 10h20z" />
        </g>
        <g className="rocket-part fairing-right" data-state={fairingState}>
          <path className="hull hull-shaded" d="M100 10c18 18 28 42 28 68v48l-8 10h-20z" />
        </g>
      </g>
    </svg>
  )
}
